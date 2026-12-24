import { isScreen, screens, type ScreenName } from '@product/screens'
import { CheckIcon, Maximize2Icon, XIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { diagrams, journeys, models, sequences, systems } from '../../content/diagrams'
import { DataModelCanvas } from '@/diagrams/data-model'
import { JourneyCanvas } from '@/diagrams/journey'
import { SequenceChart } from '@/diagrams/sequence'
import { SystemCanvas } from '@/diagrams/system'
import { describe } from '@/lib/describe'

import { LiveDialog } from './live-dialog'
import { ScreenPicture } from './screen-picture'

/** Product screens side by side. Selecting one opens it live. */
export function Shots({ children, of }: { children?: ReactNode; of: string }) {
	const names = of.split(' ').filter(isScreen)
	const [open, setOpen] = useState<ScreenName | null>(null)
	return (
		<figure className="figure">
			<div
				className="shots"
				data-count={names.length}
				data-wide={names.every((name) => screens[name].sizes[0] === 'desktop') || undefined}
			>
				{names.map((name) => (
					<div key={name}>
						<button aria-label={`Open ${screens[name].title}`} onClick={() => setOpen(name)} type="button">
							{screens[name].title} <Maximize2Icon aria-hidden size={13} />
						</button>
						<span className="shot">
							<ScreenPicture name={name} />
						</span>
					</div>
				))}
			</div>
			{children ? <figcaption>{children}</figcaption> : null}
			<LiveDialog onClose={() => setOpen(null)} screen={open} />
		</figure>
	)
}

/** The same facts as the picture, for anyone who cannot use the picture. */
function InWords({ of }: { of: string }) {
	const diagram = diagrams[of]
	return diagram ? (
		<ul className="sr-only">
			{describe(diagram).map((line) => (
				<li key={line}>{line}</li>
			))}
		</ul>
	) : null
}

const missing = (kind: string, of: string) =>
	new Error(`There is no ${kind} called “${of}” in content/diagrams`)

export function System({ of }: { of: string }) {
	const map = systems[of]
	if (!map) throw missing('system', of)
	return (
		<div className="canvas">
			<InWords of={of} />
			<SystemCanvas map={map} />
		</div>
	)
}

export function Database({ of }: { of: string }) {
	const model = models[of]
	if (!model) throw missing('data model', of)
	return (
		<div className="canvas">
			<InWords of={of} />
			<DataModelCanvas model={model} />
		</div>
	)
}

export function UserFlow({ of }: { of: string }) {
	const journey = journeys[of]
	const [open, setOpen] = useState<ScreenName | null>(null)
	if (!journey) throw missing('user flow', of)
	return (
		<div className="canvas">
			<InWords of={of} />
			<JourneyCanvas journey={journey} onOpen={setOpen} />
			<LiveDialog onClose={() => setOpen(null)} screen={open} />
		</div>
	)
}

export function Messages({ of }: { of: string }) {
	const sequence = sequences[of]
	if (!sequence) throw missing('sequence', of)
	return <SequenceChart sequence={sequence} />
}

export function Facts({ children }: { children: ReactNode }) {
	return <dl className="facts">{children}</dl>
}

export function Fact({ children, name }: { children: ReactNode; name: string }) {
	return (
		<div>
			<dt>{name}</dt>
			<dd>{children}</dd>
		</div>
	)
}

export function Examples({ children }: { children: ReactNode }) {
	return <div className="examples">{children}</div>
}

/** One right or wrong example, drawn with the real components. */
export function Example({ children, no = false, say }: { children: ReactNode; no?: boolean; say: string }) {
	return (
		<figure data-no={no || undefined}>
			<div className="product example-stage">{children}</div>
			<figcaption>
				{no ? <XIcon aria-label="Avoid" size={18} /> : <CheckIcon aria-label="Do" size={18} />} {say}
			</figcaption>
		</figure>
	)
}

/** A plain stage for product components inside a page. */
export function Stage({ children }: { children: ReactNode }) {
	return (
		<div className="specimen">
			<div className="product">{children}</div>
		</div>
	)
}
