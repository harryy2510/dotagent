import { useLibrary } from '@/shell/context'
import { To } from '@/shell/to'

export function NotFound() {
	const { openSearch } = useLibrary()
	return (
		<div className="frame">
			<article className="doc">
				<header>
					<h1>That page isn’t here</h1>
					<p className="lead">It may have moved or been renamed.</p>
				</header>
				<p className="actions">
					<button className="solid" onClick={openSearch} type="button">
						Search
					</button>
					<To className="plain" path="">
						Library home
					</To>
				</p>
			</article>
		</div>
	)
}
