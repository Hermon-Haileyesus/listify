import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';

import Pagination from '@/components/Pagination';
import Layout from '@/layout/Layout';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';

interface Props {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
    };
}

export default function Products({ products }: Props) {
    const { t } = useTranslation();

    const { url } = usePage();

    // Get current search from URL
    const searchParams = new URLSearchParams(
        url.split('?')[1] || '',
    );

    const currentSearch = searchParams.get('search') || '';

    const [query, setQuery] = useState(currentSearch);

    useEffect(() => {
        // Don't send another request if the search hasn't changed
        if (query === currentSearch) {
            return;
        }

        const timer = setTimeout(() => {
            router.get(
                '/',
                query
                    ? {
                          search: query,
                      }
                    : {},
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                },
            );
        }, 400);

        return () => clearTimeout(timer);
    }, [query, currentSearch]);

    return (
        <Layout>
            <Head title="Products" />

            {/* Hero */}
            <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {t('tagline')}
                </p>

                <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                    {t('heroTitle')}
                </h1>

                <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
                    {t('heroText')}
                </p>

                <a
                    href="/products/create"
                    className="mt-8 inline-flex rounded-full bg-primary px-6 py-1 text-sm md:text-lg tracking-wide font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                    {t('postProduct')}
                </a>
            </section>

            {/* Products */}
            <section
                id="listings"
                className="mx-auto max-w-6xl px-5 pb-20"
            >
                {/* Heading + Search */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-xl font-semibold tracking-tight">
                        {t('products')}
                    </h2>

                    <div className="relative w-full sm:max-w-sm">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                        <input
                            type="search"
                            value={query}
                            onChange={(e) =>
                                setQuery(e.target.value)
                            }
                            placeholder={t('searchPlaceholder')}
                            aria-label={t('search')}
                            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3  text-base outline-none transition focus:ring-2 focus:ring-ring"
                        />
                    </div>
                </div>

                {/* Products */}
                {products.data.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                        <p className="text-sm text-muted-foreground">
                            {t('noProducts')}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.data.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {products.last_page > 1 && (
                    <Pagination links={products.links} />
                )}
            </section>
        </Layout>
    );
}
