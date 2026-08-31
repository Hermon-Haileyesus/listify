import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface FormSelectProps {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: {
        value: string;
        label: string;
    }[];
}

export default function FormSelect({
    id,
    label,
    value,
    onChange,
    options,
}: FormSelectProps) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();
    const selectedOption = options.find((option) => option.value === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={containerRef} className="relative">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
            </label>

            {/* Button */}
            <button
                type="button"
                id={id}
                onClick={() => setOpen(!open)}
                className="border-input focus:ring-ring mt-1.5 flex w-full items-center justify-between rounded-xl border bg-background px-4 py-2.5 text-left text-base transition outline-none hover:bg-secondary focus:ring-2"
            >
                <span
                    className={
                        selectedOption
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                    }
                >
                    {selectedOption?.label || t('select')}
                </span>

                <svg
                    className={`size-4 transition-transform ${
                        open ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {/* Dropdown */}
            {open && (
                <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-lg">
                    {options.map((option) => {
                        const selected = option.value === value;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                    onChange(option.value);
                                    setOpen(false);
                                }}
                                className={`w-full rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                                    selected
                                        ? 'bg-secondary font-medium'
                                        : 'hover:bg-secondary'
                                }`}
                            >
                                {option.label}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
