'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { createClient } from '@/lib/supabase/client';

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      const supabase = createClient();

      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError('이메일 또는 비밀번호를 확인해 주세요.');
        return;
      }

      router.replace('/');
      router.refresh();
    } catch {
      setError('로그인 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='max-w-100 bg-app-surface border border-app-border rounded-xl p-5 w-full'>
      <form onSubmit={handleLogin} className='flex flex-col gap-3'>
        <Field>
          <FieldLabel htmlFor='email'>이메일</FieldLabel>
          <Input
            id='email'
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder='이메일을 입력해주세요.'
            autoComplete='username'
          />
        </Field>

        <Field>
          <FieldLabel htmlFor='password'>비밀번호</FieldLabel>
          <Input
            id='password'
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder='비밀번호를 입력해주세요.'
            autoComplete='current-password'
          />
        </Field>

        {error && (
          <p className='text-sm text-red-500' role='alert'>
            {error}
          </p>
        )}

        <Button size='lg' type='submit' disabled={loading}>
          {loading ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </div>
  );
}
