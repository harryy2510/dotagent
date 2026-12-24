import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

import { describe as group, expect, test } from 'vite-plus/test'

import { describe } from '@/lib/describe'
import { forReading, heading } from '@/lib/markdown'
import { contrast, readTokens, textPairs } from '@/lib/tokens'

import { diagrams, journeys, models, sequences, systems } from '../content/diagrams'
import { base, libraries } from '../library.config'

const root = join(import.meta.dirname, '..')
const names = readdirSync(join(root, 'content'), { encoding: 'utf8', recursive: true })
const pages = names
	.filter((name) => name.endsWith('.mdx'))
	.map((name) => ({ name, text: readFileSync(join(root, 'content', name), 'utf8') }))
const menus = names
	.filter((name) => name.endsWith('meta.json'))
	.map((name) => ({
		folder: dirname(name),
		listed: (JSON.parse(readFileSync(join(root, 'content', name), 'utf8')) as { pages: string[] }).pages
	}))
const addresses = new Set([
	'/',
	...pages.map((page) => `/${page.name.replace(/(\/index)?\.mdx$/, '')}`),
	...pages.map((page) => `/${page.name.split('/')[0]}`),
	...libraries.map((library) => `/${library.id}`)
])
/** Examples of what to write are not links or diagrams. */
const prose = (text: string) => text.replace(/```[\s\S]*?```|`[^`\n]*`/g, '')
const screens = readFileSync(join(root, 'product/screens/index.tsx'), 'utf8')
const hasScreen = (name: string) => new RegExp(String.raw`^\t'?${name}'?: \{`, 'm').test(screens)
const demoNames = (
	/export const demos = \{([^}]*)\}/.exec(
		readFileSync(join(root, 'product/showcase/index.ts'), 'utf8')
	)?.[1] ?? ''
)
	.split(',')
	.map((name) => name.split(':')[0]?.trim())

group('pages', () => {
	test.each(pages)('$name links only to pages that exist', ({ text }) => {
		const links = [...prose(text).matchAll(/\]\((\/[^)#]*)/g)].map((match) => match[1])
		const paths = [...text.matchAll(/^(?:replacedBy:|\s+- \{.*\bpage:) ([\w/-]+)/gm)].map(
			(match) => `/${match[1]}`
		)
		expect([...links, ...paths].filter((link) => !addresses.has(link ?? ''))).toEqual([])
	})

	test.each(pages)('$name names diagrams and screens that exist', ({ text }) => {
		const kinds: Record<string, object> = {
			Database: models,
			Messages: sequences,
			SlideFlow: journeys,
			SlideSystem: systems,
			System: systems,
			UserFlow: journeys
		}
		const wrong = [...prose(text).matchAll(/<(\w+) of="([^"]+)"/g)].filter(([, kind = '', of = '']) => {
			if (kinds[kind]) return !(of in kinds[kind])
			if (kind === 'Demo') return !demoNames.includes(of)
			if (!['Screens', 'Shots', 'SlideScreen'].includes(kind)) return false
			return of.split(' ').some((name) => !hasScreen(name))
		})
		const cover =
			/^cover: \[(.*)\]/m
				.exec(text)?.[1]
				?.split(',')
				.map((name) => name.trim()) ?? []
		expect([...wrong.map((match) => match[0]), ...cover.filter((name) => !hasScreen(name))]).toEqual([])
	})
})

group('menus', () => {
	test.each(menus)('$folder lists every page once', ({ folder, listed }) => {
		const here = readdirSync(join(root, 'content', folder), { withFileTypes: true })
			.filter((entry) => (entry.isDirectory() ? entry.name !== 'diagrams' : entry.name.endsWith('.mdx')))
			.map((entry) => entry.name.replace('.mdx', ''))
		expect(listed.filter((name) => !name.startsWith('---')).toSorted()).toEqual(here.toSorted())
	})

	test('every section belongs to a library', () => {
		const shown = new Set<string>(libraries.flatMap((library) => library.sections))
		expect(menus.find((menu) => menu.folder === '.')?.listed.filter((name) => !shown.has(name))).toEqual([])
	})
})

test.each(Object.entries(diagrams))('the diagram %s reads as sentences without gaps', (_, diagram) => {
	const lines = describe(diagram)
	expect(lines.length).toBeGreaterThan(1)
	expect(lines.join('\n')).not.toContain('undefined')
})

group('product colors', () => {
	const { dark, light } = readTokens(readFileSync(join(root, 'product/tokens.css'), 'utf8'))
	test.each(textPairs(light))('text on %s in %s can be read in light and dark', (back, front) => {
		for (const theme of [light, dark])
			expect(contrast(theme[back] ?? '', theme[front] ?? '')).toBeGreaterThanOrEqual(4.5)
	})
})

group('the site itself', () => {
	test('home pages and the hero link to pages that exist', () => {
		const hero = readFileSync(join(root, 'product/showcase/hero.tsx'), 'utf8')
		const paths = [...hero.matchAll(/ path="([^"]+)"/g)].map((match) => match[1] ?? '')
		const maps = libraries.flatMap((library) => (typeof library.opens === 'object' ? [library.opens] : []))
		expect([...paths, ...maps.map((map) => map.page)].filter((path) => !addresses.has(`/${path}`))).toEqual(
			[]
		)
		expect(maps.filter((map) => !systems[map.system])).toEqual([])
	})

	test('Markdown keeps code as it is, and links work where the library is published', () => {
		const text = forReading(
			'`<System of="production" />` and [a page](/guide/how-it-works)\n\n<System of="production" />'
		)
		expect(text).toContain('`<System of="production" />`')
		expect(text).toContain(`](${base}guide/how-it-works)`)
		expect(text).toContain(`- ${systems.production?.zones[0]?.title}: `)
	})

	test('a replaced decision says so before anything else', () => {
		const lines = heading({ replacedBy: 'decisions/new', title: 'Old', waiting: [] }).split('\n\n')
		expect(lines[1]).toContain('Replaced')
	})
})
