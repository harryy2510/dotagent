import { readdirSync, readFileSync } from 'node:fs'

import { expect, test } from 'vite-plus/test'

const folder = new URL('../src/styles/', import.meta.url)
const rules = readdirSync(folder)
	.filter((name) => name.endsWith('.css'))
	.flatMap((name) => {
		const css = readFileSync(new URL(name, folder), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
		return [...css.matchAll(/([^{};]+)\{([^{}]*)\}/g)].map((rule) => ({
			body: rule[2]!,
			selector: rule[1]!.trim().replace(/\s+/g, ' ')
		}))
	})

// A hidden label is placed against the nearest positioned parent. If the scroller is not that parent, the
// label sits far down the page itself, and the page scrolls into empty space.
test('everything that scrolls holds its hidden labels', () => {
	const scrolls = rules.filter(({ body }) => /overflow(?:-[xy])?:[^;]*\b(?:auto|scroll)\b/.test(body))
	const positioned = rules.filter(({ body }) => /position:/.test(body)).map((rule) => rule.selector)
	expect(scrolls.length).toBeGreaterThan(5)
	const loose = scrolls.filter(
		({ selector }) => !positioned.some((held) => ` ${selector}`.includes(` ${held}`))
	)
	expect(loose.map((rule) => rule.selector)).toEqual([])
})
