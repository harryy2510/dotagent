import { Hero } from '@product/showcase'

import { SystemCanvas } from '@/diagrams/system'
import { sectionsOf } from '@/lib/library'
import { useLibrary } from '@/shell/context'
import { To } from '@/shell/to'

import { systems } from '../../content/diagrams'
import { libraries } from '../../library.config'

/** One of the libraries: what it is about, then every page it holds. */
export function LibraryHome() {
	const { place, sections } = useLibrary()
	const library = libraries.find((item) => item.id === place.library)
	if (!library) return null
	const map = typeof library.opens === 'object' ? systems[library.opens.system] : undefined
	return (
		<div className="frame">
			<div className="home">
				<header>
					<h1>{library.title}</h1>
				</header>
				{library.opens === 'product' ? <Hero /> : null}
				{map && typeof library.opens === 'object' ? (
					<section className="home-map">
						<div className="canvas">
							<SystemCanvas map={map} />
						</div>
						<p>
							Select a service to see what it does. <To path={library.opens.page}>Open the full map</To>
						</p>
					</section>
				) : null}
				<div className="shelves">
					{sectionsOf(sections, library.id).map((section) => (
						<section key={section.id}>
							<h2>
								<To path={section.id}>{section.title}</To>
							</h2>
							<ul>
								{section.entries.map((entry) => (
									<li key={entry.path}>
										<To path={entry.path}>{entry.title}</To>
									</li>
								))}
							</ul>
						</section>
					))}
				</div>
			</div>
		</div>
	)
}
