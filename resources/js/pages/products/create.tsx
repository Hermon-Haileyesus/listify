import { Head, Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';

export default function CreateProduct() {
    const { t } = useTranslation();

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        company: '',
        location: '',
        website: '',
        tags: '',
        description: '',
        image: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post('/products', {
            forceFormData: true,
        });
    };

    return (
        <Layout>
            <Head title={t('addProduct')} />

            <main className="mx-auto w-full max-w-3xl px-5 py-12">
                {/* Back */}
                <Link
                    href="/products/manage"
                    className="text-sm text-muted-foreground underline underline-offset-4"
                >
                    ← {t('manageProducts')}
                </Link>

                {/* Header */}
                <div className="mt-6">
                    <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                        {t('addProduct')}
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {t('manageProductsSub')}
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
                >
                    <div className="space-y-5">

                        {/* Product name */}
                        <div>
                            <label
                                htmlFor="title"
                                className="text-sm font-medium"
                            >
                                {t('productName')}
                            </label>

                            <input
                                id="title"
                                name="title"
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                required
                                maxLength={120}
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5  text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.title && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Company */}
                        <div>
                            <label
                                htmlFor="company"
                                className="text-sm font-medium"
                            >
                                {t('companyName')}
                            </label>

                            <input
                                id="company"
                                name="company"
                                type="text"
                                value={data.company}
                                onChange={(e) =>
                                    setData('company', e.target.value)
                                }
                                required
                                maxLength={120}
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.company && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.company}
                                </p>
                            )}
                        </div>

                        {/* Location */}
                        <div>
                            <label
                                htmlFor="location"
                                className="text-sm font-medium"
                            >
                                {t('productLocation')}
                            </label>

                            <input
                                id="location"
                                name="location"
                                type="text"
                                value={data.location}
                                onChange={(e) =>
                                    setData('location', e.target.value)
                                }
                                required
                                maxLength={120}
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.location && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.location}
                                </p>
                            )}
                        </div>

                        {/* Website */}
                        <div>
                            <label
                                htmlFor="website"
                                className="text-sm font-medium"
                            >
                                {t('productWebsite')}
                            </label>

                            <input
                                id="website"
                                name="website"
                                type="text"
                                value={data.website}
                                onChange={(e) =>
                                    setData('website', e.target.value)
                                }
                                placeholder="https://example.com"
                                required
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.website && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.website}
                                </p>
                            )}
                        </div>

                        {/* Tags */}
                        <div>
                            <label
                                htmlFor="tags"
                                className="text-sm font-medium"
                            >
                                {t('tags')}
                            </label>

                            <input
                                id="tags"
                                name="tags"
                                type="text"
                                value={data.tags}
                                onChange={(e) =>
                                    setData('tags', e.target.value)
                                }
                                required
                                maxLength={120}
                                placeholder="e.g. laptop, electronics, technology"
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.tags && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.tags}
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="description"
                                className="text-sm font-medium"
                            >
                                {t('productDescription')}
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                required
                                rows={5}
                                maxLength={600}
                                className="mt-1.5 w-full resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-base outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.description && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Image */}
                        <div>
                            <label
                                htmlFor="image"
                                className="text-sm font-medium"
                            >
                                {t('productImage')}
                            </label>

                            <input
                                id="image"
                                name="image"
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setData(
                                        'image',
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className="mt-1.5 block w-full rounded-xl border border-input bg-background px-4 py-2.5  text-base file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-foreground"
                            />

                            <p className="mt-1 text-xs text-muted-foreground">
                                Max 2MB.
                            </p>

                            {errors.image && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.image}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Link
                            href="/products/manage"
                            className="rounded-xl px-5 py-2.5 text-center text-sm font-medium transition-colors hover:bg-secondary"
                        >
                            {t('cancel')}
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : t('save')}
                        </button>
                    </div>
                </form>
            </main>
        </Layout>
    );
}
