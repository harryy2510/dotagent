import type { Edge, Node, NodeProps } from '@xyflow/react'
import { KeyRoundIcon, Link2Icon } from 'lucide-react'
import { useMemo, useState } from 'react'

import { arrangeTables, rowMiddle, type Side } from './arrange'
import { Canvas, Handles } from './canvas'
import { endOf } from './line'
import type { DataModel } from './types'

type TableNode = Node<DataModel['tables'][number], 'table'>
function TableCard({ data, selected }: NodeProps<TableNode>) {
	return (
		<div className="table-card" data-selected={selected} data-tone={data.tone}>
			<Handles />
			<header>
				<strong>{data.name}</strong>
				<span>{data.about}</span>
			</header>
			{data.columns.map((column) => (
				<div
					className="table-column"
					data-key={column.primary || column.to ? '' : undefined}
					key={column.name}
				>
					{column.primary ? (
						<KeyRoundIcon aria-label="Primary key" size={14} />
					) : column.to ? (
						<Link2Icon aria-label={`Points to ${column.to}`} size={14} />
					) : (
						<i />
					)}
					<b>{column.name}</b>
					<em>{column.type}</em>
				</div>
			))}
			{data.more ? <footer>{data.more} more columns</footer> : null}
		</div>
	)
}

const nodeTypes = { table: TableCard }

/** The crow's foot marks the side that can have many. */
function Markers() {
	return (
		<svg aria-hidden className="markers">
			<defs>
				<marker
					id="one"
					markerHeight="18"
					markerUnits="userSpaceOnUse"
					markerWidth="18"
					orient="auto-start-reverse"
					refX="14"
					refY="9"
					viewBox="0 0 18 18"
				>
					<path d="M5 3 V15" />
				</marker>
				<marker
					id="many"
					markerHeight="18"
					markerUnits="userSpaceOnUse"
					markerWidth="18"
					orient="auto-start-reverse"
					refX="16"
					refY="9"
					viewBox="0 0 18 18"
				>
					<path d="M16 2 L4 9 L16 16" />
				</marker>
			</defs>
		</svg>
	)
}

export function DataModelCanvas({ model, quiet = false }: { model: DataModel; quiet?: boolean }) {
	const [picked, setPicked] = useState<string | null>(null)
	const boxes = useMemo(() => arrangeTables(model), [model])
	const links = model.tables.flatMap((table) =>
		table.columns.flatMap((column) =>
			column.to ? [{ column: column.name, from: table.name, one: column.one, to: column.to }] : []
		)
	)
	const near = new Set(
		links.filter((link) => link.from === picked || link.to === picked).flatMap((link) => [link.from, link.to])
	)
	const nodes: Node[] = model.tables.map((table) => {
		const { h = 0, w = 0, x = 0, y = 0 } = boxes.get(table.name) ?? {}
		return {
			ariaLabel: `${table.name}. ${table.about}`,
			className: picked && picked !== table.name && !near.has(table.name) ? 'dim' : '',
			data: table,
			height: h,
			id: table.name,
			position: { x, y },
			selected: picked === table.name,
			type: 'table',
			width: w
		}
	})
	const edges: Edge[] = links.flatMap((link) => {
		const from = boxes.get(link.from)
		const to = boxes.get(link.to)
		if (!from || !to) return []
		const row = (table: string, column: string) => {
			const columns = model.tables.find((item) => item.name === table)?.columns ?? []
			return rowMiddle(
				Math.max(
					0,
					columns.findIndex((item) => (column ? item.name === column : item.primary))
				)
			)
		}
		const [out, into]: [Side, Side] = from.x > to.x ? ['l', 'r'] : from.x < to.x ? ['r', 'l'] : ['r', 'r']
		const on = link.from === picked || link.to === picked
		const same = links.filter((item) => item.to === link.to)
		return [
			{
				className: picked ? (on ? 'on' : 'dim') : '',
				data: {
					corners: true,
					from: { ...endOf(from, out), y: from.y + row(link.from, link.column) },
					lane: same.indexOf(link) - (same.length - 1) / 2,
					to: { ...endOf(to, into), y: to.y + row(link.to, '') }
				},
				id: `${link.from}-${link.column}`,
				markerEnd: 'one',
				markerStart: link.one ? 'one' : 'many',
				source: link.from,
				target: link.to,
				type: 'line'
			}
		]
	})
	return (
		<>
			<Markers />
			<Canvas
				edges={edges}
				nodes={nodes}
				nodeTypes={nodeTypes}
				onPick={(node) => setPicked(node && node.id !== picked ? node.id : null)}
				quiet={quiet}
				readable={0.72}
			/>
		</>
	)
}
