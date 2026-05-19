import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import inertia from '@inertiajs/vite';

export default defineConfig({
    plugins: [
        inertia(),
        laravel({
            input: 'resources/js/app.tsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    // Tambahkan ini untuk membantu Node v24 mencari file
    resolve: {
        extensions: ['.js', '.ts', '.jsx', '.tsx', '.json', '.css']
    }
});