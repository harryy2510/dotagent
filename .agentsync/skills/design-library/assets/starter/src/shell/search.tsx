import { useStaticSearch } from 'fumadocs-core/search/client'
import {
	SearchDialog,
	SearchDialogClose,
	SearchDialogContent,
	SearchDialogHeader,
	SearchDialogIcon,
	SearchDialogInput,
	SearchDialogList,
	SearchDialogOverlay,
	type SharedProps
} from 'fumadocs-ui/components/dialog/search'

import type { ComponentProps } from 'react'

import { everyPage, type Section } from '@/lib/library'

import { base } from '../../library.config'

/** Searches the words inside every page. Before you type, it lists the pages you opened last. */
export function Search({
	recent,
	sections,
	...props
}: SharedProps & { recent: string[]; sections: Section[] }) {
	const search = useStaticSearch({ from: `${base}api/search` })
	const pages = everyPage(sections)
	const before: ComponentProps<typeof SearchDialogList>['defaultItems'] & object = recent.flatMap((path) => {
		const found = pages.find((item) => item.page.path === path)
		return found ? [{ content: found.page.title, id: path, type: 'page' as const, url: `/${path}` }] : []
	})
	return (
		<SearchDialog {...search} {...props}>
			<SearchDialogOverlay />
			<SearchDialogContent className="search">
				<SearchDialogHeader>
					<SearchDialogIcon />
					<SearchDialogInput placeholder="Search every page" />
					<SearchDialogClose />
				</SearchDialogHeader>
				<SearchDialogList defaultItems={before.length ? before : null} />
			</SearchDialogContent>
		</SearchDialog>
	)
}
