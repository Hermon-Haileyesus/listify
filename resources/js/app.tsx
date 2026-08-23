import { createInertiaApp } from '@inertiajs/react';
import './i18n';
const appName = import.meta.env.VITE_APP_NAME || 'Listify';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    progress: {
        color: '#4B5563',
    },
});
