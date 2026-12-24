import { AnchorProvider, TOCItem, type TOCItemType } from 'fumadocs-core/toc'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { use } from 'react'

import { components } from '@/kit/mdx'
import { contentClient } from '@/lib/content'
import { everyPage } from '@/lib/library'
import { useLibrary } from '@/shell/context'
import { around } from '@/shell/shell'
import { To } from '@/shell/to'

function Outline({ toc }: { toc: TOCItemType[] }) {
	return (
		<nav aria-label="On this page" className="toc">
			<h2>On this page</h2>
			<ul>
				{toc.map((item) => (
					<li key={item.url}>
						<TOCItem href={item.url}>{item.title}</TOCItem>
					</li>
				))}
			</ul>
		</nav>
	)
}

function Pager() {
	const near = around(useLibrary().place)
	if (!near) return null
	return (
		<nav aria-label="Previous and next" className="pager">
			{near.before ? (
				<To path={near.before.path}>
					<ArrowLeftIcon aria-hidden size={16} />
					<span>{near.before.title}</span>
				</To>
			) : (
				<span />
			)}
			{near.after ? (
				<To path={near.after.path}>
					<span>{near.after.title}</span>
					<ArrowRightIcon aria-hidden size={16} />
				</To>
			) : null}
		</nav>
	)
}

export function ContentPage({ file }: { file: string }) {
	const { place, sections } = useLibrary()
	const content = contentClient.getPage(file)
	const shown = place.page ?? place.entry
	if (!content || !shown) throw new Error(`There is no page for ${file}`)
	const toc = use(content.load()).toc.filter((item) => item.depth === 2)
	const Body = content.body
	const isOverview = place.page && place.page.path === place.entry?.path
	const title = isOverview ? place.entry?.title : shown.title
	const now = shown.replacedBy
		? everyPage(sections).find((item) => item.page.path === shown.replacedBy)?.page
		: undefined
	if (shown.layout === 'slides') return <Body components={components} />
	if (shown.layout === 'canvas')
		return (
			<article className="full">
				<header>
					<h1>{title}</h1>
					{shown.summary ? <p>{shown.summary}</p> : null}
				</header>
				<Body components={components} />
			</article>
		)
	const outlined = shown.layout === 'reading' && toc.length > 1
	const page = (
		<div className="frame" data-toc={outlined || undefined}>
			<div className="flow">
				<article className="doc" data-layout={shown.layout}>
					<header>
						<h1>{title}</h1>
						{shown.summary ? <p className="lead">{shown.summary}</p> : null}
						{now ? (
							<p className="replaced">
								This was replaced by <To path={now.path}>{now.title}</To>.
							</p>
						) : null}
					</header>
					<Body components={components} />
				</article>
				<Pager />
			</div>
			{outlined ? <Outline toc={toc} /> : null}
		</div>
	)
	return outlined ? (
		<AnchorProvider single toc={toc}>
			{page}
		</AnchorProvider>
	) : (
		page
	)
}
