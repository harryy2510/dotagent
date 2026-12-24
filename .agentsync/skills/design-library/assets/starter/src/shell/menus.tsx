import { Logo } from '@product/ui/logo'
import {
	ArrowLeftIcon,
	ChevronRightIcon,
	LibraryBigIcon,
	PanelLeftCloseIcon,
	SearchIcon,
	XIcon
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import {
	findPages,
	sectionsOf,
	stateNames,
	type Entry,
	type Page,
	type Place,
	type Section
} from '@/lib/library'

import { libraries } from '../../library.config'
import { To } from './to'

function useKeepInView(key: string | undefined) {
	const list = useRef<HTMLElement>(null)
	useEffect(() => {
		list.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
	}, [key])
	return list
}

function Rows({ current, pages }: { current?: string; pages: (Entry | Page)[] }) {
	const groups = [...new Set(pages.map((page) => page.group))]
	return groups.map((group) => (
		<div className="group" key={group}>
			{group ? <h3>{group}</h3> : null}
			<ul>
				{pages
					.filter((page) => page.group === group)
					.map((page) => (
						<li key={page.path}>
							<To aria-current={page.path === current ? 'page' : undefined} path={page.path}>
								<span>{page.title}</span>
								{'pages' in page && page.pages ? <em>{page.pages.length}</em> : null}
							</To>
						</li>
					))}
			</ul>
		</div>
	))
}

function Marked({ text, words }: { text: string; words: string }) {
	const at = words ? text.toLowerCase().indexOf(words.toLowerCase()) : -1
	if (at < 0) return text
	return (
		<>
			{text.slice(0, at)}
			<mark>{text.slice(at, at + words.length)}</mark>
			{text.slice(at + words.length)}
		</>
	)
}

export function LibraryMenu({
	onClose,
	place,
	sections: all
}: {
	onClose: () => void
	place: Place
	sections: Section[]
}) {
	const sections = sectionsOf(all, place.library)
	const here = place.section?.id
	const [text, setText] = useState('')
	const [open, setOpen] = useState(() => new Set(here ? [here] : []))
	const list = useKeepInView(place.path)
	useEffect(() => {
		if (here) setOpen((now) => (now.has(here) ? now : new Set([here])))
	}, [here])
	const found = text.trim() ? findPages(sections, text) : []
	return (
		<aside aria-label="Library" className="menu library" id="library">
			<div className="menu-top">
				<To aria-label="Library home" className="product" path="">
					<Logo className="text-[19px]" />
				</To>
				<button
					aria-controls="library"
					aria-expanded
					aria-label="Hide library menu"
					className="icon-button"
					onClick={onClose}
					title="Hide library menu  ["
					type="button"
				>
					<PanelLeftCloseIcon size={17} />
				</button>
			</div>
			{libraries.length > 1 ? (
				<nav aria-label="Libraries" className="switch">
					{libraries.map((item) => (
						<To
							aria-current={place.path && item.id === place.library ? 'true' : undefined}
							key={item.id}
							path={item.id}
						>
							{item.title}
						</To>
					))}
				</nav>
			) : null}
			<label className="filter">
				<SearchIcon aria-hidden size={15} />
				<span className="sr-only">Filter pages</span>
				<input
					onChange={(event) => setText(event.target.value)}
					onKeyDown={(event) => event.key === 'Escape' && setText('')}
					placeholder="Filter pages"
					value={text}
				/>
				{text ? (
					<button aria-label="Clear filter" onClick={() => setText('')} type="button">
						<XIcon size={14} />
					</button>
				) : null}
			</label>
			<nav aria-label="Library pages" className="menu-pages" ref={list}>
				{text.trim() ? (
					found.length ? (
						<ul className="found">
							{found.map(({ page, where }) => (
								<li key={page.path}>
									<To aria-current={page.path === place.path ? 'page' : undefined} path={page.path}>
										<span>
											<Marked text={page.title} words={text.trim()} />
										</span>
										<em>{where}</em>
									</To>
								</li>
							))}
						</ul>
					) : (
						<p className="nothing">
							No page is called “{text}”. Try a shorter word, or clear the filter to browse.
						</p>
					)
				) : (
					sections.map((section) => {
						const shown = open.has(section.id)
						return (
							<section data-open={shown} key={section.id}>
								<h2>
									<button
										aria-expanded={shown}
										aria-label={`${shown ? 'Close' : 'Open'} ${section.title}`}
										onClick={() =>
											setOpen((now) => {
												const next = new Set(now)
												if (!next.delete(section.id)) next.add(section.id)
												return next
											})
										}
										type="button"
									>
										<ChevronRightIcon aria-hidden size={14} />
									</button>
									<To aria-current={section.id === place.path ? 'page' : undefined} path={section.id}>
										<span>{section.title}</span>
										<em>{section.entries.length}</em>
									</To>
								</h2>
								{shown ? <Rows current={place.entry?.path} pages={section.entries} /> : null}
							</section>
						)
					})
				)}
			</nav>
		</aside>
	)
}

/** The menu of one proposal. It takes the place of the library menu while you are inside. */
export function SpaceMenu({
	libraryShown,
	onClose,
	onLibrary,
	place
}: {
	libraryShown: boolean
	onClose: () => void
	onLibrary: () => void
	place: Place
}) {
	const { entry, page, section } = place
	const list = useKeepInView(page?.path)
	if (!entry?.pages || !section) return null
	return (
		<aside aria-label={entry.title} className="menu space" id="space">
			<div className="menu-top">
				{libraryShown ? (
					<span />
				) : (
					<button
						aria-controls="library"
						aria-expanded={false}
						className="plain open-library"
						onClick={onLibrary}
						title="Show library menu  ["
						type="button"
					>
						<LibraryBigIcon aria-hidden size={17} /> Library menu
					</button>
				)}
				<button
					aria-controls="space"
					aria-expanded
					aria-label="Hide this menu"
					className="icon-button"
					onClick={onClose}
					title="Hide this menu  ]"
					type="button"
				>
					<PanelLeftCloseIcon size={17} />
				</button>
			</div>
			<To className="back" path={section.id}>
				<ArrowLeftIcon aria-hidden size={15} /> All {section.title.toLowerCase()}
			</To>
			<div className="space-name">
				<h2>{entry.title}</h2>
				{entry.state ? (
					<p className="state">
						<i data-state={entry.state} /> {stateNames[entry.state]}
					</p>
				) : null}
			</div>
			<nav aria-label={`${entry.title} pages`} className="menu-pages" ref={list}>
				<Rows current={page?.path} pages={entry.pages} />
			</nav>
		</aside>
	)
}
