import { stateNames, type State } from '@/lib/library'
import { ScreenPicture } from '@/kit/screen-picture'
import { To } from '@/shell/to'
import { isScreen } from '@product/screens'

export function StateLabel({ state }: { state?: State }) {
	return state ? (
		<span className="state">
			<i data-state={state} /> {stateNames[state]}
		</span>
	) : null
}

export function PlainList({ items }: { items: { note?: string; path: string; title: string }[] }) {
	return (
		<ul className="plain-list">
			{items.map((item) => (
				<li key={item.path + item.title}>
					<To path={item.path}>
						<span>{item.title}</span>
						{item.note ? <em>{item.note}</em> : null}
					</To>
				</li>
			))}
		</ul>
	)
}

export function Cover({ names = [] }: { names?: string[] }) {
	return (
		<span className="cover" data-count={names.length}>
			{names.filter(isScreen).map((name) => (
				<span className="shot" key={name}>
					<ScreenPicture name={name} />
				</span>
			))}
		</span>
	)
}
