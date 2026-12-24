import { diagrams } from '../../content/diagrams'
import { base } from '../../library.config'
import { describe } from './describe'
import { stateNames, type State } from './library'

const code = /```[\s\S]*?```|`[^`\n]*`/
const diagram = /<(?:Database|Messages|SlideFlow|SlideSystem|System|UserFlow) of="(?<name>[^"]+)" \/>/
const link = /\]\(\/(?!\/)/
const parts = new RegExp(`${code.source}|${diagram.source}|${link.source}`, 'g')

/**
 * Prepares a page for reading as Markdown: diagrams become the sentences they stand for, and links get the
 * folder the library is published in. Code is left as it was written.
 */
export function forReading(text: string) {
	return text.replace(parts, (found, name?: string) => {
		if (found === '](/') return `](${base}`
		const drawn = name ? diagrams[name] : undefined
		return drawn
			? describe(drawn)
					.map((line) => `- ${line}`)
					.join('\n')
			: found
	})
}

type Facts = {
	description?: string
	replacedBy?: string
	state?: State
	title: string
	waiting: { ask: string; who: string }[]
}

/** What the page shows around its text. Without it an agent would take a replaced decision for the current one. */
export function heading({ description, replacedBy, state, title, waiting }: Facts) {
	return [
		`# ${title}`,
		replacedBy && `**Replaced. Read [the page that took its place](${base}${replacedBy}.md) instead.**`,
		description,
		state && `State: ${stateNames[state]}`,
		waiting.length
			? `Waiting for an answer:\n\n${waiting.map((item) => `- ${item.ask} (${item.who})`).join('\n')}`
			: ''
	]
		.filter(Boolean)
		.join('\n\n')
}

type Files = { serve: (path: string) => Promise<Response | undefined> }

export async function serveMarkdown(files: Files, request: Request) {
	const { pathname } = new URL(request.url)
	const path = pathname.startsWith(base) ? pathname.slice(base.length - 1) : pathname
	return (await files.serve(path)) ?? new Response(null, { status: 404 })
}
