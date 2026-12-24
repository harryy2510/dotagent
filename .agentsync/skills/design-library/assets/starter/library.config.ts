/** The folder this library is published in, with a slash at each end. Use '/' for its own domain. */
export const base = '/library/'

export const company = 'Acme'

/** Two sentences under the title of the home page: what the company makes, and what this is. */
export const about =
	'Acme makes scheduling and payment software for home-repair companies. This is the library its designers and engineers share.'

/** One line at the bottom of the home page. Set it to undefined for a real library. */
export const note: { href: string; link: string; text: string } | undefined = {
	href: 'https://github.com/harryy2510/dotagent',
	link: 'DotAgent',
	text: 'Acme is made up. This is a working sample you can copy, from'
}

type Library = {
	id: string
	/** What its home page opens with: the product, or a map of what is running and the page it is on. */
	opens: 'product' | { page: string; system: string }
	/** Folders in `content/`, in the order of the menu. */
	sections: string[]
	title: string
}

/** One app can hold several libraries. They share the sections they both name. One entry is enough. */
export const libraries: [Library, ...Library[]] = [
	{
		id: 'design',
		opens: 'product',
		sections: ['guide', 'proposals', 'brand', 'foundations', 'components', 'patterns', 'screens'],
		title: 'Design'
	},
	{
		id: 'engineering',
		opens: { page: 'system/what-it-runs-on', system: 'production' },
		sections: ['guide', 'proposals', 'system', 'data', 'flows', 'decisions', 'operations'],
		title: 'Engineering'
	}
]
