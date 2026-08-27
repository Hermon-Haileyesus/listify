import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';

export default function LoginPage() {
    const { t } = useTranslation();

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
                    {t('loginTitle')}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    {t('loginSub')}
                </p>

                <form
                    className="mt-8 space-y-4"
                    onSubmit={submit}
                >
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

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {processing
                            ? 'Logging in...'
                            : t('login')}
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

