import {
	BaseEdge,
	getBezierPath,
	getSmoothStepPath,
	Position,
	type EdgeProps,
	type Edge
} from '@xyflow/react'

import type { Box, Side } from './arrange'

export type End = { side: Side; x: number; y: number }
export type LineData = {
	/** How far a line with corners runs before it turns. Lines that share an end get different lanes. */
	lane?: number
	/** Where along the way it turns, from 0 to 1. */
	turn?: number
}

const positions = { b: Position.Bottom, l: Position.Left, r: Position.Right, t: Position.Top }

/** The middle of one side of a box. */
export function endOf(box: Box, side: Side): End {
	const x = side === 'l' ? box.x : side === 'r' ? box.x + box.w : box.x + box.w / 2
	const y = side === 't' ? box.y : side === 'b' ? box.y + box.h : box.y + box.h / 2
	return { side, x, y }
}

type LineEdge = Edge<LineData & { corners: boolean; from: End; to: End }, 'line'>

/**
 * Draws from the layout's own numbers. React Flow measures the page instead, and gets it wrong inside a slide
 * that is scaled down.
 */
function Line({ data, id, label, markerEnd, markerStart }: EdgeProps<LineEdge>) {
	if (!data) return null
	const { corners, from, lane = 0, to, turn } = data
	const ends = {
		sourcePosition: positions[from.side],
		sourceX: from.x,
		sourceY: from.y,
		targetPosition: positions[to.side],
		targetX: to.x,
		targetY: to.y
	}
	const facing = (from.side === 'r' && to.side === 'l') || (from.side === 'l' && to.side === 'r')
	const [path, labelX, labelY] = corners
		? getSmoothStepPath({
				...ends,
				borderRadius: 18,
				centerX: facing ? (from.x + to.x) / 2 + lane * 16 : undefined,
				offset: facing ? 10 : 28 + Math.max(0, lane) * 14,
				stepPosition: turn
			})
		: getBezierPath(ends)
	return (
		<BaseEdge
			id={id}
			label={label}
			labelBgBorderRadius={8}
			labelBgPadding={[9, 5]}
			labelX={labelX}
			labelY={labelY}
			markerEnd={markerEnd}
			markerStart={markerStart}
			path={path}
		/>
	)
}

export const edgeTypes = { line: Line }
