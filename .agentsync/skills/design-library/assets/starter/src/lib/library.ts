import { libraries } from '../../library.config'

export const states = ['planned', 'in-progress', 'live', 'done'] as const
export type State = (typeof states)[number]
export const stateNames: Record<State, string> = {
	done: 'Done',
	'in-progress': 'In progress',
	live: 'Live',
	planned: 'Planned'
}

/** Reading: text. Canvas: one diagram or device fills the page. Component: wide, with examples. Slides: a deck. */
export const layouts = ['reading', 'canvas', 'component', 'slides'] as const
export type Layout = (typeof layouts)[number]

export type Page = {
	also: string[]
	file: string
	group: string
	layout: Layout
	path: string
	replacedBy?: string
	summary?: string
	title: string
}
export type Entry = Page & {
	cover?: string[]
	/** A proposal: a folder of pages with its own menu. The first page is its overview. */
	pages?: Page[]
	state?: State
	waiting: { ask: string; page: string; who: string }[]
}
export type Section = { about: string; entries: Entry[]; id: string; title: string }

export type Place = {
	entry?: Entry
	library: string
	missing: boolean
	page?: Page
	path: string
	section?: Section
}

export const isLibrary = (id: string) => libraries.some((item) => item.id === id)

const holds = (library: string, section: string) =>
	libraries.some((item) => item.id === library && item.sections.includes(section))

export function sectionsOf(sections: Section[], library: string) {
	const order = libraries.find((item) => item.id === library)?.sections ?? []
	return order.flatMap((id) => sections.find((section) => section.id === id) ?? [])
}

/** `last` is the library the reader was in, so a shared section keeps them there. */
export function locate(sections: Section[], address: string, last = libraries[0].id): Place {
	const path = address.replace(/^\/|\/$/g, '')
	if (!path) return { library: last, missing: false, path }
	if (isLibrary(path)) return { library: path, missing: false, path }
	const section = sections.find((item) => item.id === path.split('/')[0])
	const entry = section?.entries.find(
		(item) => item.path === path || item.pages?.some((page) => page.path === path)
	)
	const page = entry?.pages?.find((item) => item.path === path)
	const library =
		!section || holds(last, section.id)
			? last
			: (libraries.find((item) => holds(item.id, section.id))?.id ?? last)
	return { entry, library, missing: !section || (path !== section.id && !entry), page, path, section }
}

export function everyPage(sections: Section[]) {
	return sections.flatMap((section) =>
		section.entries.flatMap((entry) => [
			{ page: entry as Page, where: section.title },
			...(entry.pages ?? []).slice(1).map((page) => ({ page, where: entry.title }))
		])
	)
}

export function findPages(sections: Section[], text: string) {
	const words = text.toLowerCase().split(/\s+/).filter(Boolean)
	return everyPage(sections)
		.flatMap((item) => {
			const title = item.page.title.toLowerCase()
			const all = [title, item.where, item.page.group, ...item.page.also].join(' ').toLowerCase()
			if (!words.every((word) => all.includes(word))) return []
			const inTitle = words.every((word) => title.includes(word))
			return [
				{
					...item,
					rank: (title.startsWith(words.join(' ')) ? 0 : inTitle ? 1 : 2) + (item.page.replacedBy ? 10 : 0)
				}
			]
		})
		.toSorted((a, b) => a.rank - b.rank)
}
