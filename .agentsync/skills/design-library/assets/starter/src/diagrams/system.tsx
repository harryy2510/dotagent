import type { Edge, Node, NodeProps } from '@xyflow/react'
import { XIcon } from 'lucide-react'
import { useMemo, useState } from 'react'

import { arrangeSystem, facing } from './arrange'
import { arrow, Canvas, Handles } from './canvas'
import { endOf } from './line'
import { ServiceLogo, type LogoName } from './logos'
import type { SystemMap, Tone } from './types'

type ServiceNode = Node<{ logo: LogoName; name: string; role: string }, 'service'>
function ServiceCard({ data, selected }: NodeProps<ServiceNode>) {
	return (
		<div className="service" data-selected={selected}>
			<Handles />
			<ServiceLogo name={data.logo} />
			<div>
				<strong>{data.name}</strong>
				<span>{data.role}</span>
			</div>
		</div>
	)
}

type ZoneNode = Node<{ logo?: LogoName; title: string; tone: Tone }, 'zone'>
function ZoneCard({ data }: NodeProps<ZoneNode>) {
	return (
		<div className="zone" data-tone={data.tone}>
			<Handles />
			<div className="zone-name">
				{data.logo ? <ServiceLogo name={data.logo} size={28} /> : null}
				{data.title}
			</div>
		</div>
	)
}

const nodeTypes = { service: ServiceCard, zone: ZoneCard }

/** A phone is too narrow for the map, so it gets the same parts as a list, each with what it calls. */
function SystemList({ map }: { map: SystemMap }) {
	const names = new Map(
		map.zones.flatMap((zone) => [
			[zone.id, zone.title] as const,
			...zone.services.map((item) => [item.id, item.name] as const)
		])
	)
	const calls = (id: string) =>
		map.links.flatMap((link) => (link.from === id ? [names.get(link.to) ?? link.to] : [])).join(', ')
	return (
		<div className="system-list">
			{map.zones.map((zone) => (
				<section data-tone={zone.tone} key={zone.id}>
					<h2>{zone.title}</h2>
					<ul>
						{zone.services.map((item) => (
							<li key={item.id}>
								<ServiceLogo name={item.logo} size={44} />
								<div>
									<strong>{item.name}</strong>
									<p>{item.about}</p>
									{calls(item.id) ? <small>Calls {calls(item.id)}</small> : null}
								</div>
							</li>
						))}
					</ul>
					{calls(zone.id) ? <small>Everything here can call {calls(zone.id)}</small> : null}
				</section>
			))}
		</div>
	)
}

export function SystemCanvas({ map, quiet = false }: { map: SystemMap; quiet?: boolean }) {
	const [picked, setPicked] = useState<string | null>(null)
	const boxes = useMemo(() => arrangeSystem(map), [map])
	const near = new Set(
		map.links
			.filter((link) => link.from === picked || link.to === picked)
			.flatMap((link) => [link.from, link.to])
	)
	const services = map.zones.flatMap((zone) => zone.services)
	const service = services.find((item) => item.id === picked)
	const place = (id: string) => {
		const { h = 0, w = 0, x = 0, y = 0 } = boxes.get(id) ?? {}
		return { height: h, id, position: { x, y }, width: w }
	}
	const nodes: Node[] = [
		...map.zones.map((zone) => ({
			...place(zone.id),
			data: { logo: zone.logo, title: zone.title, tone: zone.tone },
			focusable: false,
			selectable: false,
			type: 'zone',
			zIndex: 0
		})),
		...services.map((item) => ({
			...place(item.id),
			ariaLabel: `${item.name}, ${item.role}`,
			className: picked && picked !== item.id && !near.has(item.id) ? 'dim' : '',
			data: item,
			selected: picked === item.id,
			type: 'service',
			zIndex: 2
		}))
	]
	const edges: Edge[] = map.links.flatMap((link, index) => {
		const from = boxes.get(link.from)
		const to = boxes.get(link.to)
		if (!from || !to) return []
		const [out, into] = facing(from, to)
		const on = link.from === picked || link.to === picked
		return [
			{
				animated: !quiet,
				className: picked ? (on ? 'on' : 'dim') : '',
				data: { corners: false, from: endOf(from, out), to: endOf(to, into) },
				id: `${link.from}-${link.to}-${index}`,
				label: link.label,
				markerEnd: arrow,
				source: link.from,
				target: link.to,
				type: 'line',
				zIndex: 1
			}
		]
	})
	return (
		<>
			{quiet ? null : <SystemList map={map} />}
			<Canvas
				edges={edges}
				nodes={nodes}
				nodeTypes={nodeTypes}
				onPick={(node) => setPicked(node?.type === 'service' ? node.id : null)}
				quiet={quiet}
				readable={0.64}
			>
				{service && !quiet ? (
					<aside className="detail">
						<ServiceLogo name={service.logo} size={52} />
						<div>
							<strong>{service.name}</strong>
							<p>{service.about}</p>
						</div>
						<button aria-label="Close" className="icon-button" onClick={() => setPicked(null)} type="button">
							<XIcon size={18} />
						</button>
					</aside>
				) : null}
			</Canvas>
		</>
	)
}
