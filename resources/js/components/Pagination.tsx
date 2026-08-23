import { Link } from '@inertiajs/react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    links: PaginationLink[];
}

export default function Pagination({ links }: Props) {
    return (
        <div className="mt-8 flex justify-center gap-2">
            {links.map((link, index) => {
                if (!link.url) {
                    return (
                        <span
                            key={index}
                            className="rounded-lg px-3 py-2 text-sm text-muted-foreground"
                            dangerouslySetInnerHTML={{
                                __html: link.label,
                            }}
                        />
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url}
                        preserveScroll
                        className={`rounded-lg px-3 py-2 text-sm ${
                            link.active
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-border hover:bg-secondary'
                        }`}
                        dangerouslySetInnerHTML={{
                            __html: link.label,
                        }}
                    />
                );
            })}
        </div>
    );
}
