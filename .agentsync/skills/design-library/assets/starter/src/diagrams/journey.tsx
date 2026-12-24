import type { Edge, Node, NodeProps } from '@xyflow/react'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, PlayIcon, SquareIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

import { ScreenPicture } from '@/kit/screen-picture'
import { screens, type ScreenName } from '@product/screens'

import { arrangeJourney, onward } from './arrange'
import { arrow, Canvas, Handles } from './canvas'
import { endOf } from './line'
import type { Journey, JourneyStep } from './types'

type StepNode = Node<JourneyStep & { number: number }, 'step'>
function StepCard({ data }: NodeProps<StepNode>) {
	const desktop = screens[data.screen].sizes[0] === 'desktop'
	return (
		<div className="step">
			<Handles />
			<div className="step-shot" data-desktop={desktop}>
				<ScreenPicture name={data.screen} />
			</div>
			<div className="step-text">
				<b>{data.number}</b>
				<div>
					<strong>{data.title}</strong>
					<span>{data.note}</span>
				</div>
			</div>
		</div>
	)
}

type ChoiceNode = Node<{ ask: string }, 'choice'>
function ChoiceCard({ data }: NodeProps<ChoiceNode>) {
	return (
		<div className="choice">
			<Handles />
			<svg aria-hidden viewBox="0 0 200 200">
				<path d="M88 13 Q100 1 112 13 L187 88 Q199 100 187 112 L112 187 Q100 199 88 187 L13 112 Q1 100 13 88 Z" />
			</svg>
			<strong>{data.ask}</strong>
		</div>
	)
}

const nodeTypes = { choice: ChoiceCard, step: StepCard }

export function JourneyCanvas({
	journey,
	onOpen,
	quiet = false
}: {
	journey: Journey
	onOpen?: (screen: ScreenName) => void
	quiet?: boolean
}) {
	const [at, setAt] = useState<number | null>(null)
	const { boxes, links } = useMemo(() => arrangeJourney(journey), [journey])
	const all = journey.rows.flat().filter((item) => item !== null)
	const asks = new Set(all.flatMap((item) => (item.ask === undefined ? [] : [item.id])))
	const steps = all.filter((item) => item.ask === undefined)
	const current = at === null ? undefined : steps[at]
	const nodes: Node[] = all.map((item) => {
		const { h = 0, w = 0, x = 0, y = 0 } = boxes.get(item.id) ?? {}
		const base = {
			className: current && current.id !== item.id ? 'dim' : '',
			height: h,
			id: item.id,
			position: { x, y },
			width: w
		}
		return item.ask === undefined
			? {
					...base,
					ariaLabel: `${item.title}. ${item.note}`,
					data: { ...item, number: steps.indexOf(item) + 1 },
					type: 'step'
				}
			: { ...base, data: item, focusable: false, selectable: false, type: 'choice' }
	})
	const edges: Edge[] = links.flatMap((link, index) => {
		const from = boxes.get(link.from)
		const to = boxes.get(link.to)
		if (!from || !to) return []
		const [out, into] = onward(from, to)
		const start = endOf(from, out)
		const bent = out === 'b' && Math.abs(from.x + from.w / 2 - to.x - to.w / 2) > 8
		// A choice has two ways down. The one that bends leaves from its lower edge, so the two never share a line.
		if (bent && asks.has(link.from)) {
			start.x += to.x < from.x ? -from.w / 4 : from.w / 4
			start.y -= from.h / 4
		}
		return [
			{
				animated: !quiet,
				className: current ? 'dim' : '',
				data: { corners: true, from: start, to: endOf(to, into), turn: bent ? 0.78 : undefined },
				id: `${link.from}-${link.to}-${index}`,
				label: link.label,
				markerEnd: arrow,
				source: link.from,
				target: link.to,
				type: 'line'
			}
		]
	})
	return (
		<Canvas
			edges={edges}
			focus={current?.id}
			nodes={nodes}
			nodeTypes={nodeTypes}
			onPick={(node) => {
				const step = steps.find((item) => item.id === node?.id)
				if (step) onOpen?.(step.screen)
			}}
			quiet={quiet}
			readable={0.62}
			top={72}
		>
			{quiet ? null : (
				<div className="walk">
					{at === null ? (
						<button className="solid" onClick={() => setAt(0)} type="button">
							<PlayIcon fill="currentColor" size={14} /> Walk through it
						</button>
					) : (
						<>
							<button
								aria-label="Previous step"
								className="icon-button"
								disabled={at === 0}
								onClick={() => setAt(at - 1)}
								type="button"
							>
								<ArrowLeftIcon size={18} />
							</button>
							<span>
								{at + 1} of {steps.length}
							</span>
							<button
								aria-label="Next step"
								className="icon-button"
								disabled={at === steps.length - 1}
								onClick={() => setAt(at + 1)}
								type="button"
							>
								<ArrowRightIcon size={18} />
							</button>
							<button aria-label="Stop" className="icon-button" onClick={() => setAt(null)} type="button">
								{at === steps.length - 1 ? <CheckIcon size={18} /> : <SquareIcon size={15} />}
							</button>
						</>
					)}
				</div>
			)}
		</Canvas>
	)
}
