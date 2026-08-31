import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
export default function LoginPage() {
    const { t } = useTranslation();
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/login');
    };

    return (
        <Layout>
            <Head title={t('loginTitle')} />

            <section className="mx-auto max-w-4xl px-5 py-12">
                <Link
                    href="/"
                    className="text-sm text-muted-foreground underline underline-offset-4 md:text-xl"
                >
                    ← {t('backToListings')}
                </Link>
            </section>

            <section className="mx-auto w-full max-w-md flex-1 px-5 py-16">
                <h1 className="text-3xl font-semibold tracking-tight">
                    {t('loginTitle')}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    {t('loginSub')}
                </p>

                <form className="mt-8 space-y-4" onSubmit={submit}>
                    {/* Email */}
                    <label className="block">
                        <span className="text-sm font-medium">
                            {t('email')}
                        </span>

                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-primary"
                        />

                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.email}
                            </p>
                        )}
                    </label>

                    {/* Password */}
                    <label className="block">
                        <span className="text-sm font-medium">
                            {t('password')}
                        </span>

                        <div className="relative mt-1">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                required
                                autoComplete="current-password"
                                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 pr-11 text-base transition outline-none focus:ring-2 focus:ring-primary"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                            >
                                {showPassword ? (
                                    <EyeOff className="size-5" />
                                ) : (
                                    <Eye className="size-5" />
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password}
                            </p>
                        )}
                    </label>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {processing ? 'Logging in...' : t('login')}
                    </button>
                </form>

                <p className="mt-6 text-sm text-muted-foreground">
                    {t('noAccount')}{' '}
                    <Link
                        href="/register"
                        className="font-medium text-foreground underline underline-offset-4"
                    >
                        {t('register')}
                    </Link>
                </p>
            </section>
        </Layout>
    );
}
