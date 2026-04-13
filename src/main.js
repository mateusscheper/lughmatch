import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import '@/assets/styles.scss';

import 'primeflex/primeflex.min.css';
import 'primeicons/primeicons.css';

import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';
import { definePreset } from '@primevue/themes';

const app = createApp(App);

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#f4fafe',
            100: '#cae6fc',
            200: '#a0d2fa',
            300: '#75bef8',
            400: '#4baaf5',
            500: '#2196f3',
            600: '#1c80cf',
            700: '#1769aa',
            800: '#125386',
            900: '#0d3c61',
            950: '#0a2a47'
        },
    }
});

app.use(PrimeVue, {
    ripple: true,
    theme: {
        preset: MyPreset,
        options: {
            darkModeSelector: '.dark-mode'
        }
    }
});

app.use(router);
app.mount('#app');
