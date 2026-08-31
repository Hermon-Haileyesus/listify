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
            <Link href={`/products/${product.id}`} className="block">
                <img
                    src={product.image_url || '/images/no-image.png'}
                    alt={product.title}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
            </Link>

            <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-4">
                    <Link
                        href={`/products/${product.id}`}
                        className="text-lg font-semibold tracking-tight underline-offset-4 group-hover:underline"
                    >
                        {product.title}
                    </Link>

                    <span className="shrink-0 text-lg font-bold">
                        €{product.price}
                    </span>
                </div>

                <p className="text-xs tracking-wide text-muted-foreground uppercase">
                    {t(product.category.toLowerCase())} · {product.location}
                </p>

                <p className="line-clamp-2 text-sm text-muted-foreground">
                    {product.description}
                </p>

                <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs text-muted-foreground">
                        {t('condition')}:{' '}
                        {t(product.condition.toLowerCase().replace(' ', ''))}
                    </span>

                    <Link
                        href={`/products/${product.id}`}
                        className="text-sm font-medium text-foreground underline underline-offset-4"
                    >
                        {t('viewProduct')}
                    </Link>
                </div>
            </div>
        </article>
    );
}
