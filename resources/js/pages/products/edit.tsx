import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';
import type { Product } from '@/types';

interface Props {
    product: Product;
}

export default function EditProduct({ product }: Props) {
    const { t } = useTranslation();

    const [imageDraft, setImageDraft] = useState<string | undefined>(
        product.image
            ? `/storage/${product.image}`
            : undefined,
    );

    const {
        data,
        setData,
        post,
        processing,
        errors,
    } = useForm({
        _method: 'PUT',
        title: product.title,
        company: product.company,
        location: product.location,
        website: product.website,
        tags: product.tags,
        description: product.description,
        image: null as File | null,
    });

    const handleImageChange = (
        e: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        setData('image', file);

        const reader = new FileReader();

        reader.onload = () => {
            setImageDraft(String(reader.result));
        };

        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setData('image', null);
        setImageDraft(undefined);
    };

    const handleSubmit = (
        e: React.FormEvent<HTMLFormElement>,
    ) => {
        e.preventDefault();

        post(`/products/${product.id}`, {
            forceFormData: true,
        });
    };

    return (
        <Layout>
            <Head title={t('editProduct')} />

            <section className="mx-auto w-full max-w-3xl px-5 py-12">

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
                        {t('editProduct')}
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
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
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
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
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
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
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
                                placeholder="www.example.com"
                                required
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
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
                                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.tags && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.tags}
                                </p>
                            )}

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
                                    setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                                required
                                rows={5}
                                maxLength={600}
                                className="mt-1.5 w-full resize-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring"
                            />

                            {errors.description && (
                                <p className="mt-1 text-sm text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        {/* Image */}
                        <div>
                            <span className="text-sm font-medium">
                                {t('productImage')}
                            </span>

                            <div className="mt-2 flex items-center gap-4">

                                {/* Preview */}
                                {imageDraft ? (
                                    <img
                                        src={imageDraft}
                                        alt={product.title}
                                        width={80}
                                        height={80}
                                        className="size-20 rounded-xl object-cover"
                                    />
                                ) : (
                                    <div className="grid size-20 place-items-center rounded-xl bg-muted text-xs text-muted-foreground">
                                        {t('noImage')}

                                    </div>
                                )}

                                <div className="flex flex-col items-start gap-2">

                                    {/* Choose image */}
                                    <label className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary">
                                        {t('chooseImage')}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            hidden
                                            onChange={
                                                handleImageChange
                                            }
                                        />
                                    </label>

                                    {/* Remove image */}
                                    {imageDraft && (
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="px-1 text-xs text-destructive hover:underline"
                                        >
                                            {t('removeImage')}
                                        </button>
                                    )}
                                </div>
                            </div>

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
                            {processing
                                ? 'Updating...'
                                : t('save')}
                        </button>
                    </div>
                </form>
            </section>
        </Layout>
    );
}
