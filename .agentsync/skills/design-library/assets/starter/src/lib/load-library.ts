import { createServerFn } from '@tanstack/react-start'
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions'
import type { Folder, Item, Node } from 'fumadocs-core/page-tree'

import { source } from './content'
import type { Entry, Section } from './library'

const text = (value: unknown) => (typeof value === 'string' ? value : '')

function toEntry(item: Item, group: string): Entry[] {
	const found = source.getPages().find((page) => page.url === item.url)
	if (!found) return []
	const { also, cover, description, layout, replacedBy, state, title, waiting } = found.data
	const path = found.url.slice(1)
	return [
		{
			also,
			cover,
			file: found.path,
			group,
			layout,
			path,
			replacedBy,
			state,
			summary: description,
			title,
			waiting
		}
	]
}

/** The names between dashes in `meta.json` become the group of every page after them. */
function grouped(nodes: Node[], read: (node: Node, group: string) => Entry[]) {
	let group = ''
	return nodes.flatMap((node) => {
		if (node.type !== 'separator') return read(node, group)
		group = text(node.name)
		return []
	})
}

function toProposal(folder: Folder, group: string): Entry[] {
	const pages = grouped(folder.children, (node, name) => (node.type === 'page' ? toEntry(node, name) : []))
	const [overview] = folder.index ? toEntry(folder.index, pages[0]?.group ?? '') : pages
	if (!overview) return []
	const rest = pages.filter((page) => page.path !== overview.path)
	return [{ ...overview, group, pages: [{ ...overview, title: 'Overview' }, ...rest] }]
}

const toSection = (folder: Folder, id: string): Section => ({
	about: text(folder.description),
	entries: grouped(folder.children, (node, group) =>
		node.type === 'page' ? toEntry(node, group) : node.type === 'folder' ? toProposal(node, group) : []
	),
	id,
	title: text(folder.name)
})

export const loadLibrary = createServerFn({ method: 'GET' })
	.middleware([staticFunctionMiddleware])
	.handler(async (): Promise<Section[]> =>
		source.getPageTree().children.flatMap((node) => {
			if (node.type !== 'folder') return []
			const section = toSection(node, '')
			const id = section.entries[0]?.path.split('/')[0]
			return id ? [{ ...section, id }] : []
		})
	)
