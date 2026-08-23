import type { ReactNode } from 'react';

interface OverlayProps {
    children: ReactNode;
    onClose: () => void;
}

export default function Overlay({ children, onClose }: OverlayProps) {
    return (
        <div
            className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl"
            >
                {children}
            </div>
        </div>
    );
}
