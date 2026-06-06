import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    resolve: {
        alias: {
            '@src': path.resolve(__dirname, './src'),
        },
    },
    test: {
        coverage: {
            exclude: ['src/server.ts'],
            include: ['src/**/*.ts'],
            provider: 'v8',
            reporter: ['text', 'html'],
        },
        environment: 'node',
        globals: true,
        include: ['tests/**/*.test.ts'],
    },
});
