import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { t } = useTranslation();

    return (
        <article className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
            <img
                src={
                    product.image
                        ? `/storage/${product.image}`
                        : '/images/no-image.jpg'
                }
                alt={product.title}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
            />

            <div className="space-y-3 p-5">
                <Link
                    href={`/products/${product.id}`}
                    className="block text-lg font-semibold tracking-tight underline-offset-4 group-hover:underline"
                >
                    {product.title}
                </Link>

                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    {product.company} · {product.location}
                </p>

                <p className="line-clamp-2 text-sm text-muted-foreground">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                        {product.tags}
                    </span>

                    <a
                        href={product.website}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm font-medium text-foreground underline underline-offset-4"
                    >
                        {t('visitWebsite')}
                    </a>
                </div>
            </div>
        </article>
    );
}
