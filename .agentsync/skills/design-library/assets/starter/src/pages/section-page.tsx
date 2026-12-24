import { SearchIcon } from 'lucide-react'
import { useState } from 'react'

import { everyPage, stateNames, states, type State } from '@/lib/library'
import { useLibrary } from '@/shell/context'
import { To } from '@/shell/to'

import { Cover, StateLabel } from './lists'

export function SectionPage() {
	const { place, sections } = useLibrary()
	const [state, setState] = useState<State | null>(null)
	const [text, setText] = useState('')
	const { section } = place
	if (!section) return null
	const present = states.filter((item) => section.entries.some((entry) => entry.state === item))
	const rows = section.entries.filter(
		(entry) =>
			(!state || entry.state === state) && entry.title.toLowerCase().includes(text.trim().toLowerCase())
	)
	const groups = [...new Set(rows.map((entry) => entry.group))]
	const titleOf = (path: string) => everyPage(sections).find((item) => item.page.path === path)?.page.title
	return (
		<div className="frame">
			<div className="index">
				<header>
					<h1>{section.title}</h1>
					<p className="lead">{section.about}</p>
				</header>
				{section.entries.length > 7 || present.length > 1 ? (
					<div className="index-tools">
						<label className="filter">
							<SearchIcon aria-hidden size={15} />
							<span className="sr-only">Filter {section.title}</span>
							<input
								onChange={(event) => setText(event.target.value)}
								placeholder={`Filter ${section.entries.length} pages`}
								value={text}
							/>
						</label>
						{present.length > 1 ? (
							<div aria-label="Status" className="states" role="group">
								<button aria-pressed={!state} onClick={() => setState(null)} type="button">
									All
								</button>
								{present.map((item) => (
									<button
										aria-pressed={state === item}
										key={item}
										onClick={() => setState(item)}
										type="button"
									>
										{stateNames[item]}{' '}
										<em>{section.entries.filter((entry) => entry.state === item).length}</em>
									</button>
								))}
							</div>
						) : null}
					</div>
				) : null}
				{rows.length ? null : (
					<p className="nothing">No page in {section.title} matches. Clear the filter to see all of them.</p>
				)}
				{groups.map((group) => (
					<section key={group}>
						{group ? <h2>{group}</h2> : null}
						<ul>
							{rows
								.filter((entry) => entry.group === group)
								.map((entry) => (
									<li key={entry.path}>
										<To path={entry.path}>
											{entry.cover ? <Cover names={entry.cover} /> : null}
											<span className="row-title">
												<strong>{entry.title}</strong>
												{entry.summary ? <span>{entry.summary}</span> : null}
											</span>
										</To>
										{entry.replacedBy ? (
											<span className="row-now">
												Replaced by <To path={entry.replacedBy}>{titleOf(entry.replacedBy)}</To>
											</span>
										) : entry.pages ? (
											<em>{entry.pages.length} pages</em>
										) : null}
										<StateLabel state={entry.state} />
									</li>
								))}
						</ul>
					</section>
				))}
			</div>
		</div>
	)
}
