import { expect, test, vi } from 'vite-plus/test'

// The rules are tested with two made-up libraries, whatever this one is set to.
vi.mock('../library.config', () => ({
	libraries: [
		{ id: 'design', sections: ['proposals', 'components'] },
		{ id: 'engineering', sections: ['proposals', 'decisions'] }
	]
}))

import { findPages, locate, sectionsOf, type Entry, type Section } from '@/lib/library'

const page = (path: string, title: string, more: Partial<Entry> = {}): Entry => ({
	also: [],
	file: `${path}.mdx`,
	group: '',
	layout: 'reading',
	path,
	title,
	waiting: [],
	...more
})
const section = (id: string, entries: Entry[]): Section => ({ about: '', entries, id, title: id })
const overview = page('proposals/offline', 'Overview')
const sections = [
	section('proposals', [
		page('proposals/offline', 'Offline jobs', {
			pages: [overview, page('proposals/offline/rules', 'The rules')]
		})
	]),
	section('components', [page('components/button', 'Button', { also: ['action'] })]),
	section('decisions', [
		page('decisions/old', 'Money in cents, first try', { replacedBy: 'decisions/new' }),
		page('decisions/new', 'Money in cents')
	])
]

test('an address leads to its section, entry and page', () => {
	expect(locate(sections, '/components/button')).toMatchObject({
		entry: { title: 'Button' },
		library: 'design',
		missing: false
	})
	expect(locate(sections, '/proposals/offline')).toMatchObject({ page: { title: 'Overview' } })
	expect(locate(sections, '/proposals/offline/rules/')).toMatchObject({
		entry: { title: 'Offline jobs' },
		page: { title: 'The rules' }
	})
	expect(locate(sections, '/decisions')).toMatchObject({
		library: 'engineering',
		missing: false,
		section: { id: 'decisions' }
	})
})

test('a wrong address is missing', () => {
	for (const path of ['/nothing', '/components/nothing', '/proposals/offline/nothing'])
		expect(locate(sections, path).missing).toBe(true)
})

test('a shared section keeps the reader in the library they were in', () => {
	expect(locate(sections, '/proposals', 'engineering').library).toBe('engineering')
	expect(locate(sections, '/components', 'engineering').library).toBe('design')
	expect(sectionsOf(sections, 'design').map((item) => item.id)).toEqual(['proposals', 'components'])
})

test('the filter finds other words and puts replaced pages last', () => {
	expect(findPages(sections, 'action').map((item) => item.page.title)).toEqual(['Button'])
	expect(findPages(sections, 'money cents').map((item) => item.page.path)).toEqual([
		'decisions/new',
		'decisions/old'
	])
	expect(findPages(sections, 'zebra')).toEqual([])
})
