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

            <section className="max-w-4xl px-5 py-12 mx-auto">
                <Link
                    href="/"
                    className="text-sm md:text-xl text-muted-foreground underline underline-offset-4"
                >
                    ← {t('backToListings')}
                </Link>

                <h1 className="mt-6 text-3xl font-semibold tracking-tight md:text-5xl">
                    {product.title}
                </h1>

                <p className="mt-3 text-sm uppercase tracking-wide text-muted-foreground">
                    {t('listedBy')} {product.company} · {product.location}
                </p>

                <img
                    src={
                        product.image
                            ? `/storage/${product.image}`
                            : '/images/no-image.jpg'
                    }
                    alt={product.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="mt-8 aspect-4/3 w-full rounded-2xl border border-border object-cover"
                />

                <h2 className="mt-10 text-xl font-semibold tracking-tight">
                    {t('about')}
                </h2>

                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                    <p className="text-sm text-muted-foreground">
                        {product.description}
                    </p>
                </div>

                <dl className="mt-10 grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
                    <div>
                        <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                            {t('company')}
                        </dt>
                        <dd className="mt-1 font-medium">
                            {product.company}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                            {t('location')}
                        </dt>
                        <dd className="mt-1 font-medium">
                            {product.location}
                        </dd>
                    </div>
                </dl>

                {product.website && (
                    <a
                        href={product.website}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        {t('visitWebsite')}
                    </a>
                )}
            </section>
        </Layout>
    );
}
