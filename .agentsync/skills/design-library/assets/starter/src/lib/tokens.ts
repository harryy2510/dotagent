export type Tokens = Record<string, string>

const block = (css: string, start: string) => {
	const from = css.indexOf(start)
	return from < 0 ? '' : css.slice(from, css.indexOf('}', from))
}
const read = (text: string): Tokens =>
	Object.fromEntries(
		[...text.matchAll(/^\s*--([a-z0-9-]+):\s*([^;]+);/gm)].map((match) => [
			match[1] ?? '',
			(match[2] ?? '').trim()
		])
	)

/** Reads the product's own stylesheet, so the library never keeps a second copy of a color. */
export function readTokens(css: string) {
	const light = read(block(css, '.product {'))
	if (!light.foreground)
		throw new Error('product/tokens.css needs a `.product { … }` block with --foreground in it')
	return { dark: { ...light, ...read(block(css, ".product[data-theme='dark']")) }, light }
}

const channel = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
function brightness(hex: string) {
	const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) =>
		channel(Number.parseInt(hex.slice(at, at + 2), 16) / 255)
	)
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast between two six-digit hex colors. Text needs 4.5. */
export function contrast(one: string, two: string) {
	const [high = 0, low = 0] = [brightness(one), brightness(two)].toSorted((a, b) => b - a)
	return (high + 0.05) / (low + 0.05)
}

/** Every color with a text color of its own, such as `primary` and `primary-foreground`. */
export function textPairs(tokens: Tokens) {
	const pairs = Object.keys(tokens).flatMap((name) => {
		const back = name.replace(/-foreground$/, '')
		return back !== name && tokens[back] ? [[back, name] as const] : []
	})
	return [
		...pairs,
		...(['background', 'card'] as const).flatMap((back) =>
			tokens[back] ? [[back, 'foreground'] as const, [back, 'muted-foreground'] as const] : []
		)
	]
}
