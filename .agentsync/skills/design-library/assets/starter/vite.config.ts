import { fileURLToPath } from 'node:url'

import story from '@fumadocs/story/vite'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { nitro } from 'nitro/vite'
import { runnerImport } from 'vite'
import { defineConfig } from 'vite-plus'

import { base, libraries } from './library.config'
import { makeDownloads } from './scripts/downloads'

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))

await makeDownloads(at('.'))

const alias = { '@': at('./src'), '@product': at('./product'), tslib: 'tslib/tslib.es6.js' }
const { contentLlms, source } = (
	await runnerImport<typeof import('./src/lib/content')>('./src/lib/content.ts', {
		plugins: [fumadocsMdx()],
		resolve: { alias }
	})
).module

const content = source.getPages().map((page) => page.url)
const sections = new Set(content.map((url) => `/${url.split('/')[1]}`))
const { screens } = (
	await runnerImport<typeof import('./product/screens')>('./product/screens/index.tsx', {
		resolve: { alias }
	})
).module
/** Every address becomes a plain file, so the library can be hosted anywhere. */
const pages = [
	'/',
	'/api/search',
	...libraries.map((library) => `/${library.id}`),
	...sections,
	...content,
	...Object.keys(screens).map((name) => `/live/${name}`)
]

export default defineConfig({
	base,
	fmt: {
		printWidth: 110,
		semi: false,
		singleQuote: true,
		trailingComma: 'none',
		useTabs: true,
		ignorePatterns: ['src/routeTree.gen.ts', '.output', 'public']
	},
	lint: {
		ignorePatterns: ['src/routeTree.gen.ts', '.output'],
		options: { typeAware: true, typeCheck: true }
	},
	// Tests read files and call functions. They need no server.
	plugins: process.env.VITEST
		? []
		: [
				fumadocsMdx(),
				story(),
				tailwindcss(),
				tanstackStart({
					pages: pages.map((path) => ({ path })),
					prerender: { crawlLinks: false, enabled: true, failOnError: true }
				}),
				react(),
				nitro({ prerender: { routes: await contentLlms.files() } })
			],
	resolve: { alias },
	server: { port: 5202, strictPort: true },
	test: { include: ['tests/**/*.test.ts'] }
})
