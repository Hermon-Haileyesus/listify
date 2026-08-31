import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
export default function RegisterPage() {
    const { t } = useTranslation();

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/register', {
            onError: () => {
                setData((data) => ({
                    ...data,
                    password: '',
                    password_confirmation: '',
                }));
            },
        });
    };

    return (
        <Layout>
            <Head title={t('registerTitle')} />

            {/* Back */}
            <section className="mx-auto max-w-4xl px-5 py-12">
                <Link
                    href="/"
                    className="text-sm text-muted-foreground underline underline-offset-4 md:text-xl"
                >
                    ← {t('backToListings')}
                </Link>
            </section>

            <section className="mx-auto flex w-full max-w-md flex-1 px-5 py-16">
                <div className="w-full">
                    <h1 className="text-3xl font-semibold tracking-tight">
                        {t('registerTitle')}
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {t('registerSub')}
                    </p>

                    <form className="mt-8 space-y-4" onSubmit={submit}>
                        {/* Name */}
                        <label className="block">
                            <span className="text-sm font-medium">
                                {t('name')}
                            </span>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                required
                                autoComplete="name"
                                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base transition outline-none focus:ring-2 focus:ring-primary"
                            />

                            {errors.name && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.name}
                                </p>
                            )}
                        </label>

                        {/* Email */}
                        <label className="block">
                            <span className="text-sm font-medium">
                                {t('email')}
                            </span>

                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                required
                                autoComplete="email"
                                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base transition outline-none focus:ring-2 focus:ring-primary"
                            />

                            {errors.email && (
                                <p className="text-destructive mt-1 text-sm">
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
                                    autoComplete="new-password"
                                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 pr-11 text-base transition outline-none focus:ring-2 focus:ring-primary"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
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
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.password}
                                </p>
                            )}
                        </label>

                        {/* Confirm Password */}
                        <label className="block">
                            <span className="text-sm font-medium">
                                {t('confirmPassword')}
                            </span>

                            <div className="relative mt-1">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            'password_confirmation',
                                            e.target.value,
                                        )
                                    }
                                    required
                                    autoComplete="new-password"
                                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 pr-11 text-base transition outline-none focus:ring-2 focus:ring-primary"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword,
                                        )
                                    }
                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    aria-label={
                                        showConfirmPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="size-5" />
                                    ) : (
                                        <Eye className="size-5" />
                                    )}
                                </button>
                            </div>

                            {errors.password_confirmation && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? t('creatingAccount') : t('register')}
                        </button>
                    </form>

                    <p className="mt-6 text-sm text-muted-foreground">
                        {t('haveAccount')}{' '}
                        <Link
                            href="/login"
                            className="font-medium text-foreground underline underline-offset-4"
                        >
                            {t('login')}
                        </Link>
                    </p>
                </div>
            </section>
        </Layout>
    );
}
