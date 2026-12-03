import { useMutation } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { errorText, publicClient } from '@/api/client';
import { confirmPasswordRecovery } from '@/api/generated/sdk.gen';
import { request } from '@/api/options';
import { Action, Copy, Feedback, Field, Page } from '@/ui/components';

export default function ResetPassword() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const reset = useMutation({
    mutationFn: (proof: string) => confirmPasswordRecovery({
      ...request(publicClient), body: { token: proof, newPassword: password },
    }),
  });
  const valid = typeof token === 'string' && token.length > 0;
  return <Page title="Ustaw nowe hasło">
    {!valid ? <Copy>Otwórz link z wiadomości o zmianie hasła.</Copy>
      : reset.isSuccess ? <Feedback text="Hasło zostało zmienione." /> : <>
        <Field placeholder="Nowe hasło" value={password} onChangeText={setPassword}
          secureTextEntry autoComplete="new-password" />
        <Field placeholder="Powtórz nowe hasło" value={confirmation} onChangeText={setConfirmation}
          secureTextEntry autoComplete="new-password" />
        <Action label="Zmień hasło" busy={reset.isPending}
          disabled={reset.isPending || password.length < 8 || password !== confirmation}
          onPress={() => { if (typeof token === 'string') reset.mutate(token); }} />
        {reset.error ? <Feedback error text={errorText(reset.error)} /> : null}
      </>}
    <Action label="Wróć do aplikacji" kind="secondary" onPress={() => router.replace('/')} />
  </Page>;
}
