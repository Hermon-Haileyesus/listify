export type Product = {
    id: number;
    user_id: number;

    title: string;
    image: string | null;
    image_url: string | null;

    price: number;
    category: string;
    condition: string;
    location: string;
    description: string;

    user?: {
        id: number;
        name: string;
        email: string;
    };

    created_at: string;
    updated_at: string;
};
