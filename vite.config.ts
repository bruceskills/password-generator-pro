import { defineConfig } from 'vite'
import { crx } from '@crxjs/vite-plugin'
import { resolve } from 'path'
import { readFileSync } from 'fs'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
    plugins: [
        {
            name: 'watch-manifest',
            buildStart() {
                this.addWatchFile(resolve('./manifest.json'))
            },
            handleHotUpdate({ file, server }) {
                if (file.endsWith('manifest.json')) {
                    server.restart()
                }
            },
        },
        crx({
            manifest: JSON.parse(readFileSync('./manifest.json', 'utf-8'))
        }),
        viteStaticCopy({
            targets: [
                { src: 'src/icons/favicon.ico', dest: 'src/icons' }
            ]
        })
    ],
    build: {
        rollupOptions: {
            input: {
                popup:   'src/popup/popup.html',
                // service_worker is read directly from the manifest.json — no need here
            },
            output: {
                // flattens everything in hashed assets
                assetFileNames: 'assets/[name]-[hash][extname]',
                chunkFileNames: 'assets/[name]-[hash].js',
                entryFileNames: 'assets/[name]-[hash].js',
            },
        },
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,   // Remove console.log in production
                drop_debugger: true,
                pure_funcs: ['console.info', 'console.debug'],
            },
            mangle: {
                safari10: true,       // Compat with older browsers
            },
            format: {
                comments: false,      // Removes all comments
            },
        },
        sourcemap: false,
        cssMinify: true,
    },
})