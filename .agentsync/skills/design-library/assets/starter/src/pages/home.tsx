import { everyPage, sectionsOf, stateNames } from '@/lib/library'
import { useLibrary } from '@/shell/context'
import { To } from '@/shell/to'

import { about, company, libraries, note } from '../../library.config'
import { Cover, PlainList, StateLabel } from './lists'

export function Home() {
	const { recent, sections } = useLibrary()
	const [lead, ...others] = sections.find((section) => section.id === 'proposals')?.entries ?? []
	const guide = sections.find((section) => section.id === 'guide')?.entries[0]
	const pages = everyPage(sections)
	const opened = recent.flatMap((path) => pages.find((item) => item.page.path === path) ?? []).slice(0, 5)
	return (
		<div className="frame">
			<div className="home">
				<header>
					<h1>{company} library</h1>
					<p className="lead">
						{about} {guide ? <To path={guide.path}>{guide.title}</To> : null}
					</p>
				</header>
				{lead ? (
					<section className="home-lead">
						<To aria-label={lead.title} path={lead.path}>
							<Cover names={lead.cover} />
						</To>
						<div className="lead-text">
							<h2>
								<To path={lead.path}>{lead.title}</To>
							</h2>
							<p>{lead.summary}</p>
							<StateLabel state={lead.state} />
						</div>
						{lead.waiting.length ? (
							<div>
								<h2>Waiting for an answer</h2>
								<PlainList
									items={lead.waiting.map((item) => ({
										note: `${item.who} to answer`,
										path: item.page,
										title: item.ask
									}))}
								/>
							</div>
						) : null}
					</section>
				) : null}
				<section className="home-lists">
					{libraries.map((library) => (
						<div key={library.id}>
							<h2>
								<To path={library.id}>{library.title}</To>
							</h2>
							<PlainList
								items={sectionsOf(sections, library.id)
									.filter((section) => !['guide', 'proposals'].includes(section.id))
									.map((section) => ({
										note: section.entries.length === 1 ? '1 page' : `${section.entries.length} pages`,
										path: section.id,
										title: section.title
									}))}
							/>
						</div>
					))}
					<div>
						<h2>{opened.length ? 'You opened' : 'Other proposals'}</h2>
						<PlainList
							items={
								opened.length
									? opened.map(({ page, where }) => ({ note: where, path: page.path, title: page.title }))
									: others.map((entry) => ({
											note: entry.state && stateNames[entry.state],
											path: entry.path,
											title: entry.title
										}))
							}
						/>
					</div>
				</section>
				{note ? (
					<p className="home-note">
						{note.text} <a href={note.href}>{note.link}</a>.
					</p>
				) : null}
			</div>
		</div>
	)
}
