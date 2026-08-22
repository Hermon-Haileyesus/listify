import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from './locales/en/common';
import fiCommon from './locales/fi/common';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: enCommon,
            },
            fi: {
                translation: fiCommon,
            },
        },

        lng: 'en',

        fallbackLng: 'en',

        supportedLngs: ['en', 'fi'],

        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
