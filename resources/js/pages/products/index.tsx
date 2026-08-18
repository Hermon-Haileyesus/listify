import { Head } from '@inertiajs/react';

interface Product {
    id: number;
    title: string;
    image: string | null;
    tags: string;
    company: string;
    location: string;
    website: string;
    description: string;
}

interface Props {
    products: Product[];
}

export default function Index({ products }: Props) {
    return (
        <>
            <Head title="Products" />

            <div>
                <h1>Products</h1>

                {products.map((product) => (
                    <div key={product.id}>
                        <h2>{product.title}</h2>
                        <p>{product.website}</p>
                        <p>{product.location}</p>
                    </div>
                ))}
            </div>
        </>
    );
}
