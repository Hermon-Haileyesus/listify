import { Link, usePage, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { useState, useRef, useEffect } from 'react';
import Overlay from '@/components/Overlay';

export default function Header() {
    const { t, i18n } = useTranslation();
    const { auth } = usePage().props;

    const user = auth.user;

    const [accountOpen, setAccountOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const accountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (
            accountRef.current &&
            !accountRef.current.contains(event.target as Node)
        ) {
            setAccountOpen(false);
        }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
    }; }, []);

    const changeLanguage = (lang: 'en' | 'fi') => {
        i18n.changeLanguage(lang);
        localStorage.setItem('language', lang);
    };

    const logout = () => {
        router.post('/logout');
    };

    const deleteAccount = () => {
        router.delete('/account', {
            onSuccess: () => {
                setDeleting(false);
            },
        });
    };

return (
        <>
            <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-lg bg-primary font-semibold text-primary-foreground md:text-2xl">
                            L
                        </span>

                        <span className="text-lg font-semibold tracking-tight md:text-3xl">
                            Listify
                        </span>
                    </Link>

                    <div className="ml-auto flex items-center gap-2 md:gap-6">

                        {/* Manage Products */}
                        {user && (
                            <Link
                                href="/products/manage"
                                className="hidden tracking-wide rounded-full bg-primary px-4 py-1 text-md font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
                            >
                                {t('manageProducts')}
                            </Link>
                        )}

                        {/* Language */}
                        <div className="flex rounded-full border border-border p-0.5 md:text-lg tracking-wide">
                            <button
                                type="button"
                                onClick={() => changeLanguage('en')}
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                    i18n.language === 'en'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                EN
                            </button>

                            <button
                                type="button"
                                onClick={() => changeLanguage('fi')}
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                    i18n.language === 'fi'
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                FI
                            </button>
                        </div>

                        {/* Account */}
                        {user ? (
                            <div className="relative ml-2">

                                <button
                                    type="button"
                                    onClick={() => setAccountOpen(!accountOpen)}
                                    className="flex items-center gap-2 rounded-full border border-border p-1 pr-3 transition-colors hover:bg-secondary"
                                    aria-expanded={accountOpen}
                                >
                                    <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>

                                    <span className="hidden max-w-32 truncate text-sm font-medium sm:block">
                                        {user.name}
                                    </span>

                                    <span
                                        className={`text-xs transition-transform ${
                                            accountOpen ? 'rotate-180' : ''
                                        }`}
                                    >
                                        ▼
                                    </span>
                                </button>

                                {accountOpen && (
                                    <>


                                        <div ref={accountRef} className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">

                                            <div className="border-b border-border px-4 py-3">
                                                <p className="text-sm font-semibold">
                                                    {user.name}
                                                </p>

                                                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                                    {user.email}
                                                </p>
                                            </div>

                                            <div className="p-1.5">

                                                <Link
                                                    href="/account/edit"
                                                    onClick={() =>
                                                        setAccountOpen(false)
                                                    }
                                                    className="block rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-primary/20"
                                                >
                                                    {t('editAccount')}
                                                </Link>

                                                <Link
                                                    href="/products/manage"
                                                    onClick={() =>
                                                        setAccountOpen(false)
                                                    }
                                                    className="block rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-primary/20"
                                                >
                                                    {t('manageProducts')}
                                                </Link>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setAccountOpen(false);
                                                        setDeleting(true);
                                                    }}
                                                    className="block w-full rounded-xl px-3 py-2.5 text-left text-sm text-destructive transition-colors hover:bg-primary/20"
                                                >
                                                    {t('deleteAccount')}
                                                </button>

                                                <div className="my-1 border-t border-border" />

                                                <button
                                                    type="button"
                                                    onClick={logout}
                                                    className="block w-full rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-primary/20"
                                                >
                                                    {t('signOut')}
                                                </button>

                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-full bg-primary px-2 md:px-4 py-1 text-sm md:text-lg font-medium text-primary-foreground hover:opacity-90 tracking-wide"
                            >
                                {t('login')}
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            {/* Outside the header */}
            {deleting && (
                <Overlay onClose={() => setDeleting(false)}>
                    <h2 className="text-lg font-semibold tracking-tight">
                        {t('deleteAccountTitle')}
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {t('deleteAccountConfirm')}
                    </p>

                    <div className="mt-6 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setDeleting(false)}
                            className="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
                        >
                            {t('cancel')}
                        </button>

                        <button
                            type="button"
                            onClick={deleteAccount}
                            className="rounded-xl bg-destructive px-5 py-2.5 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-90"
                        >
                            {t('deleteAccount')}
                        </button>
                    </div>
                </Overlay>
            )}
        </>
    );
}
