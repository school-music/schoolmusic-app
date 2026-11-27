import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { errorText, publicClient } from '@/api/client';
import { verifyEmail } from '@/api/generated/sdk.gen';
import { request } from '@/api/options';
import { Action, Copy, Feedback, Page } from '@/ui/components';

export default function VerifyEmail() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  const router = useRouter();
  const cache = useQueryClient();
  const verification = useMutation({
    mutationFn: (proof: string) => verifyEmail({ ...request(publicClient), body: { token: proof } }),
    onSuccess: () => cache.invalidateQueries({ queryKey: ['account'] }),
  });
  return <Page title="Zweryfikuj e-mail">
    {verification.isSuccess ? <Feedback text="Adres e-mail został zweryfikowany." />
      : typeof token === 'string' && token.length > 0
        ? <Action label="Potwierdź adres" busy={verification.isPending} disabled={verification.isPending}
          onPress={() => verification.mutate(token)} />
        : <Copy>Otwórz link weryfikacyjny z wiadomości e-mail.</Copy>}
    {verification.error ? <Feedback error text={errorText(verification.error)} /> : null}
    <Action label="Wróć do aplikacji" kind="secondary" onPress={() => router.replace('/')} />
  </Page>;
}
