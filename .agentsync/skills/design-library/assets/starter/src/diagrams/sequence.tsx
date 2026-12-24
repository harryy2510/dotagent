import { ServiceLogo } from './logos'
import type { Sequence } from './types'

export function SequenceChart({ sequence: { lanes, steps } }: { sequence: Sequence }) {
	const nameOf = (id: string) => lanes.find((item) => item.id === id)?.name
	const lane = (id: string) => lanes.findIndex((item) => item.id === id)
	return (
		<div
			className="sequence"
			style={{ '--lanes': lanes.length } as React.CSSProperties}
			aria-label="Messages, in order"
			role="region"
			tabIndex={0}
		>
			<div className="sequence-lanes">
				{lanes.map((item) => (
					<div key={item.id}>
						<ServiceLogo name={item.logo} size={44} />
						<strong>{item.name}</strong>
					</div>
				))}
			</div>
			<ol>
				{steps.map((step, index) => {
					const from = lane(step.from)
					const to = lane(step.to)
					const inside = from === to
					return (
						<li
							data-back={to < from || undefined}
							data-inside={inside || undefined}
							key={step.text}
							style={
								{
									'--from': Math.min(from, to),
									'--over': Math.max(1, Math.abs(to - from))
								} as React.CSSProperties
							}
						>
							<div>
								<p>
									<b>{index + 1}</b>
									<span className="sr-only">
										{inside ? nameOf(step.from) : `${nameOf(step.from)} to ${nameOf(step.to)}`}:
									</span>{' '}
									<span>{step.text}</span>
								</p>
								{inside ? null : <i aria-hidden />}
								{step.note ? <small>{step.note}</small> : null}
							</div>
						</li>
					)
				})}
			</ol>
		</div>
	)
}
