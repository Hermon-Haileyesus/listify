import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types';
import Layout from '@/layout/Layout';
import Overlay from '@/components/Overlay';

interface Props {
    products: Product[];
}

interface FlashProps {
    flash: {
        message?: string;
    };
}

export default function ManageProducts({ products }: Props) {
    const { t } = useTranslation();

    const [deleting, setDeleting] = useState<Product | null>(null);
    const [showMessage, setShowMessage] = useState(true);

    const { flash } = usePage().props as unknown as FlashProps;

    // Show flash message for 3 seconds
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

    // Delete product
    const deleteProduct = () => {
        if (!deleting) {
            return;
        }

        router.delete(`/products/${deleting.id}`, {
            onSuccess: () => {
                setDeleting(null);
            },
        });
    };

    return (
        <Layout>
            <Head title={t('manageProducts')} />

            <section className="max-w-5xl px-5 py-12 mx-auto">
                <Link
                    href="/"
                    className="text-sm md:text-xl text-muted-foreground underline underline-offset-4"
                >
                    ← {t('backToListings')}
                </Link>
            </section>
            <section className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">

                {/* Success message */}
                {flash?.message && showMessage && (
                    <div className="mb-6 rounded-l  bg-primary px-5 py-2.5 text-XL font-medium text-primary-foreground">
                        {t(flash.message)}
                    </div>
                )}

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            {t('manageProducts')}
                        </h1>

                        <p className="mt-2 text-sm text-muted-foreground">
                            {t('manageProductsSub')}
                        </p>
                    </div>

                    <Link
                        href="/products/create"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        <span
                            aria-hidden
                            className="text-lg leading-none"
                        >
                            +
                        </span>

                        {t('addProduct')}
                    </Link>
                </div>

                {/* No products */}
                {products.length === 0 ? (
                    <div className="mt-10 rounded-2xl border border-dashed border-border p-12 text-center">
                        <p className="text-sm text-muted-foreground">
                            {t('noProducts')}
                        </p>

                        <Link
                            href="/products/create"
                            className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                        >
                            {t('addProduct')}
                        </Link>
                    </div>
                ) : (

                    /* Products */
                    <ul className="mt-8 space-y-4">
                        {products.map((product) => (
                            <li
                                key={product.id}
                                className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4"
                            >
                                {/* Product image */}
                                {product.image ? (
                                    <img
                                        src={`/storage/${product.image}`}
                                        alt={product.title}
                                        loading="lazy"
                                        width={80}
                                        height={80}
                                        className="size-20 shrink-0 rounded-xl object-cover"
                                    />
                                ) : (
                                    <img
                                        src="/images/no-image.jpg"
                                        alt={t('noImage')}
                                        width={80}
                                        height={80}
                                        className="size-20 shrink-0 rounded-xl object-cover"
                                    />
                                )}

                                {/* Product information */}
                                <div className="min-w-0 flex-1">
                                    <p className="font-semibold tracking-tight">
                                        {product.title}
                                    </p>

                                    <p className="text-xs uppercase tracking-wide text-muted-foreground">
                                        {product.company} · {product.location}
                                    </p>

                                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                        {product.description}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex w-full gap-2 sm:w-auto">

                                    {/* Edit */}
                                    <Link
                                        href={`/products/${product.id}/edit`}
                                        className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary"
                                    >
                                        {t('edit')}
                                    </Link>

                                    {/* Delete */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setDeleting(product)
                                        }
                                        className="rounded-full border border-destructive/40 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                                    >
                                        {t('delete')}
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* Delete confirmation overlay */}
            {deleting && (
                <Overlay
                    onClose={() => setDeleting(null)}
                >
                    <h2 className="text-lg font-semibold tracking-tight">
                        {t('deleteTitle')}
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {t('deleteConfirm')}{' '}
                        <span className="font-medium text-foreground">
                            {deleting.title}
                        </span>
                    </p>

                    <div className="mt-6 flex justify-end gap-2">

                        {/* Cancel */}
                        <button
                            type="button"
                            onClick={() => setDeleting(null)}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
                        >
                            {t('cancel')}
                        </button>

                        {/* Confirm delete */}
                        <button
                            type="button"
                            onClick={deleteProduct}
                            className="rounded-xl bg-destructive px-5 py-2.5 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-90"
                        >
                            {t('delete')}
                        </button>
                    </div>
                </Overlay>
            )}
        </Layout>
    );
}
