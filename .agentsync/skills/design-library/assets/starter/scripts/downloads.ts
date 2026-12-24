import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'

import { strToU8, zipSync } from 'fflate'

import { readTokens } from '../src/lib/tokens'

/** The Design Tokens format, which Figma, Style Dictionary and Tokens Studio can read. */
function toTokenFile(css: string) {
	const { dark, light } = readTokens(css)
	const colors = (tokens: Record<string, string>) =>
		Object.fromEntries(
			Object.entries(tokens).flatMap(([name, value]) =>
				/^(?:#|rgb|hsl|oklch|oklab|color\()/.test(value) ? [[name, { $type: 'color', $value: value }]] : []
			)
		)
	return `${JSON.stringify({ dark: colors(dark), light: colors(light), radius: { $type: 'dimension', $value: light.radius } }, null, '\t')}\n`
}

/** Builds the files on the Downloads page from the product itself. */
export async function makeDownloads(root: string) {
	const out = join(root, 'public/download')
	const css = await readFile(join(root, 'product/tokens.css'), 'utf8')
	const tokens = toTokenFile(css)
	const files: Record<string, Uint8Array> = { 'tokens.css': strToU8(css), 'tokens.json': strToU8(tokens) }
	for (const folder of ['ui', 'logo']) {
		const entries = await readdir(join(root, 'product', folder), { recursive: true, withFileTypes: true })
		for (const entry of entries.filter((item) => item.isFile())) {
			const path = join(entry.parentPath, entry.name)
			files[relative(join(root, 'product'), path)] = new Uint8Array(await readFile(path))
		}
	}
	await rm(out, { force: true, recursive: true })
	await mkdir(out, { recursive: true })
	// The browser's icon is the same mark.
	await copyFile(join(root, 'product/logo/mark.svg'), join(root, 'public/mark.svg'))
	await writeFile(join(out, 'tokens.css'), css)
	await writeFile(join(out, 'tokens.json'), tokens)
	await writeFile(join(out, 'design-system.zip'), zipSync(files, { mtime: new Date('2026-01-01') }))
	for (const [name, data] of Object.entries(files))
		if (name.startsWith('logo/')) await writeFile(join(out, name.slice(5)), data)
}
