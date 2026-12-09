import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
    test: {
        globals: true,
        environment: 'node',
        setupFiles: ['./tests/setup.ts'],
        pool: 'forks',
        // Equivalent to the old `poolOptions.forks.singleFork: true`.
        maxWorkers: 1,
        isolate: false,
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            include: ['src/**/*.ts'],
            exclude: ['src/index.ts'],
        },
    },
    resolve: {
        alias: { '@': resolve(__dirname, './src') },
    },
})
