import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient, QueryClientProvider, focusManager, onlineManager } from '@tanstack/react-query';
import * as Network from 'expo-network';
import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';
import { ApiError, apiUrl, makeClient, publicClient } from '@/api/client';
import type { MobileLogin } from '@/api/generated';
import { logoutSession, refreshSession } from '@/api/generated/sdk.gen';
import { request } from '@/api/options';
import { tokenExpiry } from '@/domain';

type Session = MobileLogin & { expiresAt: number; displayName?: string };
const secureKey = 'schoolmusic-session-v1';
const accountKey = (id: number) => 'schoolmusic-profile:' + apiUrl + ':' + id;

type SessionValue = {
  session: Session | null; loading: boolean; client: ReturnType<typeof makeClient>;
  signIn: (profile: MobileLogin) => Promise<void>; signOut: () => Promise<void>;
};
const SessionContext = createContext<SessionValue | undefined>(undefined);

function newCache() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 15_000,
        retry: (count, error) => count < 1 && (!(error instanceof ApiError) || error.status >= 500),
      },
      mutations: { retry: false },
    },
  });
}

function useNetworkLifecycle() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => focusManager.setFocused(state === 'active'));
    onlineManager.setEventListener((setOnline) => {
      const network = Network.addNetworkStateListener((state) => setOnline(state.isConnected !== false && state.isInternetReachable !== false));
      return () => network.remove();
    });
    return () => subscription.remove();
  }, []);
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [cache, setCache] = useState(newCache);
  const currentToken = useRef<string | null>(null);
  const currentRefresh = useRef<string | null>(null);
  const refreshInFlight = useRef<{ token: string; task: Promise<void> } | null>(null);
  const writes = useRef(Promise.resolve());
  useNetworkLifecycle();

  const persist = useCallback((work: () => Promise<void>) => {
    const next = writes.current.then(work, work);
    writes.current = next.catch(() => undefined);
    return next;
  }, []);

  const clearSession = useCallback(async () => {
    currentToken.current = null;
    currentRefresh.current = null;
    setSession(null);
    cache.clear();
    setCache(newCache());
    await persist(() => SecureStore.deleteItemAsync(secureKey));
  }, [cache, persist]);

  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const raw = await SecureStore.getItemAsync(secureKey);
        if (!raw || !active) return;
        const saved: { api: string; profile: Session } = JSON.parse(raw);
        const expiresAt = tokenExpiry(saved.profile.jwtSecurityToken);
        if (saved.api === apiUrl && expiresAt && (expiresAt > Date.now() || saved.profile.refreshToken)) {
          currentToken.current = saved.profile.jwtSecurityToken;
          currentRefresh.current = saved.profile.refreshToken ?? null;
          setSession({ ...saved.profile, expiresAt });
        } else {
          await persist(() => SecureStore.deleteItemAsync(secureKey));
        }
      } catch {
        if (active) setSession(null);
      } finally {
        if (active) setLoading(false);
      }
    }
    void restore();
    return () => { active = false; };
  }, [persist]);

  async function signIn(profile: MobileLogin) {
    const expiresAt = tokenExpiry(profile.jwtSecurityToken);
    if (!expiresAt || expiresAt <= Date.now() || !profile.userId || !profile.role || !profile.username) {
      throw new Error('Serwer zwrócił nieprawidłową sesję.');
    }
    const displayName = profile.displayName === undefined
      ? (await AsyncStorage.getItem(accountKey(profile.userId))) ?? undefined
      : profile.displayName ?? undefined;
    const next = { ...profile, expiresAt, displayName };
    await persist(() => SecureStore.setItemAsync(secureKey, JSON.stringify({ api: apiUrl, profile: next })));
    currentToken.current = profile.jwtSecurityToken;
    currentRefresh.current = profile.refreshToken ?? null;
    cache.clear();
    setCache(newCache());
    setSession(next);
  }

  const renew = useCallback((profile: Session) => {
    const token = profile.jwtSecurityToken;
    if (currentToken.current !== token) return Promise.resolve();
    if (refreshInFlight.current?.token === token) return refreshInFlight.current.task;
    const refreshToken = profile.refreshToken;
    if (!refreshToken) return clearSession();

    const task = (async () => {
      try {
        const fresh = await refreshSession({ ...request(publicClient), body: { refreshToken } });
        const expiresAt = tokenExpiry(fresh.jwtSecurityToken);
        if (!expiresAt || expiresAt <= Date.now() || fresh.userId !== profile.userId) {
          if (currentToken.current === token) await clearSession();
          return;
        }
        const next = { ...fresh, expiresAt, displayName: fresh.displayName ?? undefined };
        await persist(async () => {
          if (currentToken.current !== token) return;
          await SecureStore.setItemAsync(secureKey, JSON.stringify({ api: apiUrl, profile: next }));
          if (currentToken.current !== token) return;
          currentToken.current = fresh.jwtSecurityToken;
          currentRefresh.current = fresh.refreshToken ?? null;
          if (fresh.role !== profile.role) {
            cache.clear();
            setCache(newCache());
          }
          setSession(next);
        });
      } catch (error) {
        if (currentToken.current === token && error instanceof ApiError && [400, 401, 403].includes(error.status)) {
          await clearSession();
        }
      } finally {
        if (refreshInFlight.current?.token === token) refreshInFlight.current = null;
      }
    })();
    refreshInFlight.current = { token, task };
    return task;
  }, [cache, clearSession, persist]);

  useEffect(() => {
    if (!session) return;
    let retry: ReturnType<typeof setTimeout> | undefined;
    let active = true;
    const check = () => {
      if (currentToken.current === session.jwtSecurityToken && session.expiresAt <= Date.now()) {
        clearTimeout(retry);
        void renew(session).catch(() => undefined).then(() => {
          if (active && currentToken.current === session.jwtSecurityToken) retry = setTimeout(check, 30_000);
        });
      }
    };
    const timeout = setTimeout(check, Math.max(0, Math.min(2_147_483_647, session.expiresAt - Date.now())));
    const subscription = AppState.addEventListener('change', check);
    return () => { active = false; clearTimeout(timeout); clearTimeout(retry); subscription.remove(); };
  }, [renew, session]);

  const token = session?.jwtSecurityToken;
  const client = useMemo(() => makeClient(token), [token]);

  useEffect(() => {
    if (!token || !session) return;
    const interceptor = client.interceptors.response.use((response) => {
      if (response.status === 401 && currentToken.current === token) {
        void renew(session).catch(() => undefined);
      }
      return response;
    });
    return () => client.interceptors.response.eject(interceptor);
  }, [client, renew, session, token]);

  async function signOut() {
    await refreshInFlight.current?.task.catch(() => undefined);
    const activeToken = currentToken.current;
    const refreshToken = currentRefresh.current;
    await clearSession();
    if (activeToken) {
      await logoutSession({ ...request(makeClient(activeToken)), body: { refreshToken } }).catch(() => undefined);
    }
  }

  return <QueryClientProvider client={cache}>
    <SessionContext.Provider value={{ session, loading, client, signIn, signOut }}>
      {children}
    </SessionContext.Provider>
  </QueryClientProvider>;
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error('Missing SessionProvider');
  return context;
}
