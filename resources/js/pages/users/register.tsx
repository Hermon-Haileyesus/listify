import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';

export default function RegisterPage() {
    const { t } = useTranslation();

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/register' , {
            onError: () => {
        setData((data) => ({...data, password: '', password_confirmation: ''}));}})
    };

    return (
        <Layout>
            <Head title={t('registerTitle')} />

            <section className="max-w-4xl px-5 py-12 mx-auto">
                <Link
                    href="/"
                    className="text-sm md:text-xl text-muted-foreground underline underline-offset-4"
                >
                    ← {t('backToListings')}
                </Link>
            </section>
            <section className="mx-auto w-full max-w-md flex-1 px-5 py-16">

                <h1 className="text-3xl font-semibold tracking-tight">
                    {t('registerTitle')}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    {t('registerSub')}
                </p>

                <form
                    className="mt-8 space-y-4"
                    onSubmit={submit}
                >
                    {/* Name */}
                    <label className="block">
                        <span className="text-sm font-medium">
                            {t('companyName')}
                        </span>

                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) =>
                                setData('name', e.target.value)
                            }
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
                            onChange={(e) =>
                                setData('email', e.target.value)
                            }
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

                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-primary"
                        />

                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password}
                            </p>
                        )}
                    </label>

                    {/* Confirm Password */}
                    <label className="block">
                        <span className="text-sm font-medium">
                            Confirm password
                        </span>

                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData(
                                    'password_confirmation',
                                    e.target.value
                                )
                            }
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-primary"
                        />

                        {errors.password_confirmation && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password_confirmation}
                            </p>
                        )}
                    </label>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {processing
                            ? 'Creating account...'
                            : t('register')}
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
            </section>
        </Layout>
    );
}
