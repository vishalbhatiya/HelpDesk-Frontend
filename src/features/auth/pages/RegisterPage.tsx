import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Form, Input, Typography } from 'antd';
import { KeyRound, LifeBuoy, Mail, UserRound } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { getAuthErrorMessage, registerAccount } from '@/features/auth/api/auth.api';

const schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Include at least one uppercase letter')
    .regex(/[a-z]/, 'Include at least one lowercase letter')
    .regex(/[0-9]/, 'Include at least one number')
    .regex(/[^A-Za-z0-9]/, 'Include at least one special character'),
  confirmPassword: z.string(),
}).refine((values) => values.password === values.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords do not match',
});

type RegisterForm = z.infer<typeof schema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const { control, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const registration = useMutation({
    mutationFn: (values: RegisterForm) => registerAccount({
      name: values.name,
      email: values.email,
      password: values.password,
    }),
    onSuccess: () => navigate('/login', {
      replace: true,
      state: { registrationMessage: 'Account created successfully. Sign in to continue.' },
    }),
  });

  return <main className="grid min-h-screen lg:grid-cols-2">
    <section className="relative hidden overflow-hidden bg-brand-950 p-16 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-xl font-black text-brand-700">H</span><span><strong className="block text-lg">Helpdesk</strong><small className="text-blue-200">Ticket management system</small></span></div>
      <div className="relative max-w-xl"><span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-white/10"><LifeBuoy size={28} /></span><h1 className="text-5xl font-bold leading-tight">A simpler way<br />to get support.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-blue-100">Create an account to submit requests, follow every update, and collaborate with your support team.</p></div>
      <p className="relative text-sm text-blue-200">One workspace. Every request. Clear progress.</p>
    </section>
    <section className="flex items-center justify-center bg-white p-6 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 lg:hidden"><div className="inline-flex items-center gap-2 text-xl font-bold"><span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white">H</span> Helpdesk</div></div>
        <Typography.Title level={2} className="!mb-2">Create your account</Typography.Title>
        <Typography.Text type="secondary">Enter your details to join the support workspace.</Typography.Text>
        {registration.isError && <Alert className="mt-6" type="error" showIcon message={getAuthErrorMessage(registration.error, 'Unable to create your account. Please try again.')} />}
        <form className="mt-8 space-y-4" onSubmit={handleSubmit((data) => registration.mutate(data))} noValidate>
          <Form.Item label="Full name" validateStatus={errors.name ? 'error' : ''} help={errors.name?.message}><Controller name="name" control={control} render={({ field }) => <Input {...field} size="large" autoComplete="name" placeholder="Your full name" prefix={<UserRound size={17} className="text-slate-400" />} />} /></Form.Item>
          <Form.Item label="Email address" validateStatus={errors.email ? 'error' : ''} help={errors.email?.message}><Controller name="email" control={control} render={({ field }) => <Input {...field} size="large" type="email" autoComplete="email" placeholder="you@example.com" prefix={<Mail size={17} className="text-slate-400" />} />} /></Form.Item>
          <Form.Item label="Password" validateStatus={errors.password ? 'error' : ''} help={errors.password?.message}><Controller name="password" control={control} render={({ field }) => <Input.Password {...field} size="large" autoComplete="new-password" placeholder="At least 8 characters" prefix={<KeyRound size={17} className="text-slate-400" />} />} /></Form.Item>
          <Form.Item label="Confirm password" validateStatus={errors.confirmPassword ? 'error' : ''} help={errors.confirmPassword?.message}><Controller name="confirmPassword" control={control} render={({ field }) => <Input.Password {...field} size="large" autoComplete="new-password" placeholder="Enter your password again" prefix={<KeyRound size={17} className="text-slate-400" />} />} /></Form.Item>
          <Button htmlType="submit" type="primary" size="large" loading={registration.isPending} block>Create account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link className="font-semibold text-brand-600 hover:text-brand-700" to="/login">Sign in</Link></p>
      </div>
    </section>
  </main>;
}
