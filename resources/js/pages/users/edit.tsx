import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';
import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
interface User {
    id: number;
    name: string;
    email: string;
}

interface FlashProps {
    flash: {
        message?: string;
    };
    auth: {
        user: User;
    };
}

export default function EditAccount() {
    const { t } = useTranslation();

    const { auth, flash } = usePage().props as unknown as FlashProps;

    const [showMessage, setShowMessage] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        name: auth.user.name,
        email: auth.user.email,
        password: '',
        password_confirmation: '',
    });

    // Show success message for 3 seconds
    useEffect(() => {
        if (!flash?.message) {
            return;
        }

        setShowMessage(true);

        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, [flash?.message]);

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        put('/account/edit', {
            onSuccess: () => {
                // Clear password fields after successful update
                setData('password', '');
                setData('password_confirmation', '');
            },

            onError: () => {
                // Never keep password values after validation error
                setData('password', '');
                setData('password_confirmation', '');
            },
        });
    };

    return (
        <Layout>
            <Head title={t('editAccount')} />

            <section className="mx-auto max-w-4xl px-5 py-12">
                <Link
                    href="/"
                    className="text-sm text-muted-foreground underline underline-offset-4 md:text-base"
                >
                    ← {t('backToListings')}
                </Link>
            </section>

            {/* Success message */}
            {flash?.message && showMessage && (
                <section className="mx-auto w-full max-w-md px-5">
                    <div className="rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
                        {t(flash.message)}
                    </div>
                </section>
            )}

            {/* Edit Account */}
            <section className="mx-auto w-full max-w-md px-5 py-12">
                <h1 className="text-3xl font-semibold tracking-tight">
                    {t('editAccount')}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    {t('updateAccountSub')}
                </p>

                <form className="mt-8 space-y-5" onSubmit={submit}>
                    {/* Name */}
                    <label className="block">
                        <span className="text-sm font-medium">{t('name')}</span>

                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            minLength={3}
                            maxLength={120}
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-primary"
                        />

                        {errors.name && (
                            <p className="mt-1 text-sm text-red-500">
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
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-primary"
                        />

                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.email}
                            </p>
                        )}
                    </label>

                    {/* Password section */}
                    <div className="border-t border-border pt-5">
                        <h2 className="text-sm font-semibold">
                            {t('changePassword')}
                        </h2>

                        <p className="mt-1 text-xs text-muted-foreground">
                            {t('changePasswordSub')}
                        </p>
                    </div>

                    {/* New Password */}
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

                    {/* Confirm Password */}
                    <label className="block">
                        <span className="text-sm font-medium">
                            {t('confirmPassword')}
                        </span>

                        <div className="relative mt-1">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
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
                                    setShowConfirmPassword(!showConfirmPassword)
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
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password_confirmation}
                            </p>
                        )}
                    </label>

                    {/* Buttons */}
                    <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                        <Link
                            href="/"
                            className="rounded-xl px-5 py-2.5 text-center text-sm font-medium transition-colors hover:bg-secondary"
                        >
                            {t('cancel')}
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? t('saving') : t('save')}
                        </button>
                    </div>
                </form>
            </section>
        </Layout>
    );
}
