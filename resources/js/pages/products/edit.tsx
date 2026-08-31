import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Layout from '@/layout/Layout';
import type { Product } from '@/types';
import FormSelect from '@/components/FormSelect';

interface Props {
    product: Product;
}

export default function EditProduct({ product }: Props) {
    const { t } = useTranslation();

    const [imageDraft, setImageDraft] = useState<string | undefined>(
        product.image_url || undefined,
    );

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: product.title,
        price: String(product.price),
        category: product.category,
        condition: product.condition,
        location: product.location,
        description: product.description,
        image: null as File | null,
        remove_image: false,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        setData('image', file);
        setData('remove_image', false);

        const reader = new FileReader();

        reader.onload = () => {
            setImageDraft(String(reader.result));
        };

        reader.readAsDataURL(file);
    };

    const removeImage = () => {
        setData('image', null);
        setData('remove_image', true);
        setImageDraft(undefined);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
                                className="border-input focus:ring-ring mt-1.5 w-full rounded-xl border bg-background px-4 py-2.5 text-base transition outline-none focus:ring-2"
                            />

                            {errors.title && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Price */}
                        <div>
                            <label
                                htmlFor="price"
                                className="text-sm font-medium"
                            >
                                {t('price')}
                            </label>

                            <div className="relative mt-1.5">
                                <span className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">
                                    €
                                </span>

                                <input
                                    id="price"
                                    name="price"
                                    type="number"
                                    value={data.price}
                                    onChange={(e) =>
                                        setData('price', e.target.value)
                                    }
                                    required
                                    min="0"
                                    step="0.01"
                                    className="border-input focus:ring-ring w-full rounded-xl border bg-background py-2.5 pr-4 pl-9 text-base transition outline-none focus:ring-2"
                                />
                            </div>

                            {errors.price && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.price}
                                </p>
                            )}
                        </div>
                        {/* Category */}
                        <div>
                            <FormSelect
                                id="category"
                                label={t('category')}
                                value={data.category}
                                onChange={(value) => setData('category', value)}
                                options={[
                                    {
                                        value: 'Electronics',
                                        label: t('electronics'),
                                    },
                                    {
                                        value: 'Clothing',
                                        label: t('clothing'),
                                    },
                                    {
                                        value: 'Furniture',
                                        label: t('furniture'),
                                    },
                                    {
                                        value: 'Sports',
                                        label: t('sports'),
                                    },
                                    {
                                        value: 'Vehicles',
                                        label: t('vehicles'),
                                    },
                                    {
                                        value: 'Other',
                                        label: t('other'),
                                    },
                                ]}
                            />

                            {errors.category && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.category}
                                </p>
                            )}
                        </div>

                        {/* Condition */}
                        <div>
                            <FormSelect
                                id="condition"
                                label={t('condition')}
                                value={data.condition}
                                onChange={(value) =>
                                    setData('condition', value)
                                }
                                options={[
                                    {
                                        value: 'New',
                                        label: t('new'),
                                    },
                                    {
                                        value: 'Like New',
                                        label: t('likeNew'),
                                    },
                                    {
                                        value: 'Good',
                                        label: t('good'),
                                    },
                                    {
                                        value: 'Fair',
                                        label: t('fair'),
                                    },
                                    {
                                        value: 'Poor',
                                        label: t('poor'),
                                    },
                                ]}
                            />

                            {errors.condition && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.condition}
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
                                placeholder="e.g. Turku"
                                className="border-input focus:ring-ring mt-1.5 w-full rounded-xl border bg-background px-4 py-2.5 text-base transition outline-none focus:ring-2"
                            />

                            {errors.location && (
                                <p className="text-destructive mt-1 text-sm">
                                    {errors.location}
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
                                className="border-input focus:ring-ring mt-1.5 w-full resize-none rounded-xl border bg-background px-4 py-2.5 text-base transition outline-none focus:ring-2"
                            />

                            {errors.description && (
                                <p className="text-destructive mt-1 text-sm">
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
                                            onChange={handleImageChange}
                                        />
                                    </label>

                                    {/* Remove image */}
                                    {imageDraft && (
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="text-destructive px-1 text-xs hover:underline"
                                        >
                                            {t('removeImage')}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {errors.image && (
                                <p className="text-destructive mt-1 text-sm">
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
                            {processing ? 'Updating...' : t('save')}
                        </button>
                    </div>
                </form>
            </section>
        </Layout>
    );
}
