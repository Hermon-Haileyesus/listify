import { Link, Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types';
import Layout from '@/layout/Layout';

interface Props {
    product: Product;
}

export default function ShowProduct({ product }: Props) {
    const { t } = useTranslation();

    return (
        <Layout>
            <Head title={product.title} />

            <section className="mx-auto max-w-4xl px-5 py-12">
                {/* Back */}
                <Link
                    href="/"
                    className="text-sm text-muted-foreground underline underline-offset-4 md:text-base"
                >
                    ← {t('backToListings')}
                </Link>

                {/* Title + Price */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                            {product.title}
                        </h1>

                        <p className="mt-3 text-sm tracking-wide text-muted-foreground uppercase">
                            {t(product.category.toLowerCase())} ·{' '}
                            {product.location}
                        </p>
                    </div>

                    <p className="text-2xl font-bold md:text-3xl">
                        €{product.price}
                    </p>
                </div>

                {/* Product Image */}
                <img
                    src={product.image_url || '/images/no-image.png'}
                    alt={product.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="mt-8 aspect-4/3 w-full rounded-2xl border border-border object-cover"
                />

                {/* Description */}
                <h2 className="mt-10 text-xl font-semibold tracking-tight">
                    {t('about')}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {product.description}
                </p>

                {/* Product Details */}
                <dl className="mt-10 grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-3">
                    <div>
                        <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                            {t('category')}
                        </dt>

                        <dd className="mt-1 font-medium">
                            {' '}
                            {t(product.category.toLowerCase())}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                            {t('condition')}
                        </dt>

                        <dd className="mt-1 font-medium">
                            {t(
                                product.condition
                                    .toLowerCase()
                                    .replace(' ', ''),
                            )}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                            {t('location')}
                        </dt>

                        <dd className="mt-1 font-medium">{product.location}</dd>
                    </div>
                </dl>

                {/* Seller */}
                <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                    <p className="text-xs tracking-wide text-muted-foreground uppercase">
                        {t('seller')}
                    </p>

                    <p className="mt-2 text-lg font-semibold">
                        {product.user?.name}
                    </p>

                    {/* Contact Seller */}
                    {product.user?.email && (
                        <a
                            href={`mailto:${product.user.email}`}
                            className="mt-4 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                        >
                            {t('contactSeller')}
                        </a>
                    )}
                </div>
            </section>
        </Layout>
    );
}
