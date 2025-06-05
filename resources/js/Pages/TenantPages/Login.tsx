import React from 'react';
import { Head } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import Logo from '@/Components/Logo/Logo';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import { CheckboxInput } from '@/Components/Form/CheckboxInput';

export default function LoginPage() {
  const { data, setData, errors, post, processing } = useForm({
    email: 'admin@tenant.com',
    password: 'admin123',
    remember: true
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    post(route('tenant.login.submit'));
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-white">
      <Head title="Login" />

      <div className="flex w-full max-w-4xl bg-white rounded-lg shadow-xl overflow-hidden">
        {/* Left side: Logo or intro */}
        <div className="w-1/2 flex items-center justify-center bg-white-100 p-2">
          <Logo className="w-70 h-auto" />
        </div>

        {/* Right side: Form */}
        <form
          onSubmit={handleSubmit}
          className="w-1/2 p-10"
        >
          <h1 className="text-3xl font-bold text-center">Welcome To EstaTech</h1>
          <div className="w-24 mx-auto mt-6 border-b-2 border-indigo-500" />
          <div className="grid gap-6 mt-6">
            <FieldGroup label="Email" name="email" error={errors.email}>
              <TextInput
                name="email"
                type="email"
                error={errors.email}
                value={data.email}
                onChange={e => setData('email', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup label="Password" name="password" error={errors.password}>
              <TextInput
                type="password"
                error={errors.password}
                value={data.password}
                onChange={e => setData('password', e.target.value)}
              />
            </FieldGroup>

            <FieldGroup>
              <CheckboxInput
                label="Remember Me"
                name="remember"
                id="remember"
                checked={data.remember}
                onChange={e => setData('remember', e.target.checked)}
              />
            </FieldGroup>
          </div>

          <div className="flex items-center justify-between mt-6 border-t pt-4 text-sm text-gray-600">
            <a className="hover:underline" tabIndex={-1} href="#reset-password">
              Forgot password?
            </a>
            <LoadingButton type="submit" loading={processing} className="btn-indigo">
              Login
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>

  );
}
