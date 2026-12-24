import { useLocation } from '@tanstack/react-router'
import {
	ArrowLeftIcon,
	ArrowRightIcon,
	LibraryBigIcon,
	MoonIcon,
	PanelLeftOpenIcon,
	SearchIcon,
	SunIcon
} from 'lucide-react'
import { useTheme } from 'fumadocs-ui/provider/base'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { locate, type Place, type Section } from '@/lib/library'
import { readStored, useStored } from '@/lib/use-stored'

import { libraries } from '../../library.config'
import { LibraryProvider } from './context'
import { LibraryMenu, SpaceMenu } from './menus'
import { Search } from './search'
import { To } from './to'

export function around(place: Place) {
	const pages = place.entry?.pages
	if (!pages || !place.page) return null
	const at = pages.indexOf(place.page)
	return { after: pages[at + 1], at: at + 1, before: pages[at - 1], of: pages.length }
}

/** Full-page diagrams and slides have no room for a footer, so these arrows sit in the bar. */
function Steps({ place }: { place: Place }) {
	const near = around(place)
	if (!near) return null
	return (
		<nav aria-label="Pages in order" className="steps">
			{near.before ? (
				<To
					aria-label={`Previous: ${near.before.title}`}
					className="icon-button"
					path={near.before.path}
					title={near.before.title}
				>
					<ArrowLeftIcon aria-hidden size={16} />
				</To>
			) : null}
			<span>
				{near.at} of {near.of}
			</span>
			{near.after ? (
				<To
					aria-label={`Next: ${near.after.title}`}
					className="icon-button"
					path={near.after.path}
					title={near.after.title}
				>
					<ArrowRightIcon aria-hidden size={16} />
				</To>
			) : null}
		</nav>
	)
}

function ThemeButton() {
	const { resolvedTheme, setTheme } = useTheme()
	return (
		<button
			aria-label="Switch between light and dark"
			className="icon-button"
			onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
			type="button"
		>
			<MoonIcon className="dark:hidden" size={17} />
			<SunIcon className="hidden dark:block" size={17} />
		</button>
	)
}

/** A button that hides itself would drop the keyboard's place, so hand focus to the one that replaces it. */
function keepFocus(on: string) {
	requestAnimationFrame(() => {
		if (!document.activeElement || document.activeElement === document.body)
			document.querySelector<HTMLElement>(on)?.focus()
	})
}

export function Shell({ children, sections }: { children: ReactNode; sections: Section[] }) {
	const { pathname } = useLocation()
	const [last, setLast] = useStored('library-last', libraries[0].id)
	const [libraryOpen, setLibraryOpen] = useStored('library-open', true)
	const [recent, setRecent] = useStored<string[]>('library-recent', [])
	const [libraryInSpace, setLibraryInSpace] = useState(false)
	const [searching, setSearching] = useState(false)
	const [sheet, setSheet] = useState<'library' | 'space' | null>(null)
	const main = useRef<HTMLElement>(null)
	const place = useMemo(() => locate(sections, pathname, last), [last, pathname, sections])
	const { entry, library, page, section } = place
	const layout = (page ?? entry)?.layout
	const inSpace = Boolean(entry?.pages)
	const slides = layout === 'slides'
	const [spaceOpen, setSpaceOpen] = useState(!slides)
	const wide = layout === 'canvas' || slides
	const showLibrary = inSpace ? libraryInSpace : libraryOpen
	const showSpace = inSpace && spaceOpen

	useEffect(() => {
		setLibraryInSpace(false)
		setSpaceOpen(!slides)
	}, [entry?.path, slides])
	useEffect(() => {
		setSheet(null)
		// The first drawing uses fallbacks, so read what is really saved before writing over it.
		const here = locate(sections, pathname, readStored('library-last', libraries[0].id))
		setLast(here.library)
		const path = here.missing ? undefined : (here.page ?? here.entry)?.path
		if (path)
			setRecent(
				[path, ...readStored<string[]>('library-recent', []).filter((item) => item !== path)].slice(0, 8)
			)
	}, [pathname, sections, setLast, setRecent])

	const toggleLibrary = useCallback(() => {
		if (matchMedia(inSpace ? '(max-width: 1199px)' : '(max-width: 899px)').matches)
			setSheet((now) => (now === 'library' ? null : 'library'))
		else {
			if (inSpace) setLibraryInSpace((now) => !now)
			else setLibraryOpen(!libraryOpen)
			keepFocus('#library .menu-top button, .open-library, .show-library')
		}
	}, [inSpace, libraryOpen, setLibraryOpen])
	const opener = useRef<HTMLElement | null>(null)
	useEffect(() => {
		if (sheet) {
			opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
			document.querySelector<HTMLElement>(`#${sheet} button`)?.focus()
		} else {
			opener.current?.focus()
			opener.current = null
		}
	}, [sheet])
	const toggleSpace = useCallback(() => {
		if (matchMedia('(max-width: 899px)').matches) setSheet((now) => (now === 'space' ? null : 'space'))
		else {
			setSpaceOpen((now) => !now)
			keepFocus('#space .icon-button, .pages-button')
		}
	}, [])
	useEffect(() => {
		const press = (event: KeyboardEvent) => {
			if (document.querySelector('dialog[open]')) return
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault()
				setSearching(true)
				return
			}
			const { target } = event
			if (
				event.metaKey ||
				event.ctrlKey ||
				event.altKey ||
				(target instanceof HTMLElement &&
					target.closest('input, textarea, select, [contenteditable], [role="dialog"]'))
			)
				return
			if (event.key === '[') toggleLibrary()
			else if (event.key === ']' && inSpace) toggleSpace()
			else if (event.key === '/') {
				event.preventDefault()
				setSearching(true)
			} else if (event.key === 'Escape') setSheet(null)
		}
		addEventListener('keydown', press)
		return () => removeEventListener('keydown', press)
	}, [inSpace, toggleLibrary, toggleSpace])

	const openSearch = useCallback(() => setSearching(true), [])
	const others = useMemo(() => recent.filter((path) => path !== place.path), [place.path, recent])
	const value = useMemo(
		() => ({ openSearch, place, recent: others, sections }),
		[openSearch, others, place, sections]
	)
	return (
		<LibraryProvider value={value}>
			<div
				className="lib"
				data-library={showLibrary}
				data-sheet={sheet ?? undefined}
				data-space={showSpace}
				data-wide={wide}
			>
				<a
					className="skip"
					href="#content"
					onClick={(event) => {
						event.preventDefault()
						main.current?.focus()
					}}
				>
					Skip to content
				</a>
				{showLibrary || sheet === 'library' ? (
					<LibraryMenu key={library} onClose={toggleLibrary} place={place} sections={sections} />
				) : null}
				{showSpace || sheet === 'space' ? (
					<SpaceMenu
						libraryShown={showLibrary}
						onClose={toggleSpace}
						onLibrary={toggleLibrary}
						place={place}
					/>
				) : null}
				{sheet ? (
					<button aria-label="Close menu" className="scrim" onClick={() => setSheet(null)} type="button" />
				) : null}
				<div className="page-area">
					<header className="bar">
						<button
							aria-controls="library"
							aria-expanded={sheet === 'library'}
							aria-label="Show library menu"
							className="plain show-library"
							onClick={toggleLibrary}
							title="Show library menu  ["
							type="button"
						>
							<LibraryBigIcon aria-hidden size={17} /> <span>Library menu</span>
						</button>
						<nav aria-label="Where you are" className="crumbs">
							<To path={pathname === '/' ? '' : library}>
								{pathname === '/' ? 'Library' : libraries.find((item) => item.id === library)?.title}
							</To>
							{section ? <To path={section.id}>{section.title}</To> : null}
							{entry ? <To path={entry.path}>{entry.title}</To> : null}
							{page && page.path !== entry?.path ? <To path={page.path}>{page.title}</To> : null}
						</nav>
						{inSpace ? (
							<button
								aria-controls="space"
								aria-expanded={sheet === 'space'}
								className="plain pages-button"
								onClick={toggleSpace}
								title="Pages in this proposal  ]"
								type="button"
							>
								<PanelLeftOpenIcon aria-hidden size={16} /> Pages
							</button>
						) : null}
						{layout === 'canvas' ? <Steps place={place} /> : null}
						<div className="bar-tools">
							<button aria-label="Search" className="plain" onClick={openSearch} type="button">
								<SearchIcon aria-hidden size={16} /> <span>Search</span> <kbd>⌘K</kbd>
							</button>
							<ThemeButton />
						</div>
					</header>
					<main data-scroll-restoration-id="content" id="content" ref={main} tabIndex={-1}>
						{children}
					</main>
				</div>
				<Search onOpenChange={setSearching} open={searching} recent={others} sections={sections} />
			</div>
		</LibraryProvider>
	)
}
