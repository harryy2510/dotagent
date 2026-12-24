import type { DataModel, Journey, SystemMap } from './types'

export type Box = { h: number; w: number; x: number; y: number }
export type Side = 'b' | 'l' | 'r' | 't'

export const card = { gapX: 68, gapY: 32, h: 92, w: 246 }
const zone = { bottom: 20, gapX: 132, gapY: 84, side: 20, top: 62 }

const sum = (list: number[]) => list.reduce((total, item) => total + item, 0)
const starts = (sizes: number[], gap: number) =>
	sizes.map((_, index) => sum(sizes.slice(0, index)) + gap * index)

/** Turns "this zone sits in column 1, row 0" into positions for every zone and card. */
export function arrangeSystem({ zones }: SystemMap) {
	const tight = (columns: number) => columns * card.w + (columns - 1) * 16 + zone.side * 2
	const wide = (columns: number) => columns * card.w + (columns - 1) * card.gapX + zone.side * 2
	const columns = Array.from(
		{ length: Math.max(...zones.map((item) => item.at[0] + (item.span ?? 1))) },
		(_, at) =>
			Math.max(
				0,
				...zones.filter((item) => item.at[0] === at && !item.span).map((item) => wide(item.columns ?? 1))
			)
	)
	const tall = (item: SystemMap['zones'][number]) => {
		const lines = Math.ceil(item.services.length / (item.columns ?? 1))
		return zone.top + lines * card.h + (lines - 1) * card.gapY + zone.bottom
	}
	const rows = Array.from({ length: Math.max(...zones.map((item) => item.at[1])) + 1 }, (_, at) =>
		Math.max(0, ...zones.filter((item) => item.at[1] === at).map(tall))
	)
	for (const item of zones) {
		const [first] = item.at
		const span = item.span ?? 1
		const room = sum(columns.slice(first, first + span)) + zone.gapX * (span - 1)
		const last = first + span - 1
		// A wide zone pushes its last column out when its cards need more room than the zones above it.
		columns[last] = (columns[last] ?? 0) + Math.max(0, tight(item.columns ?? 1) - room)
	}
	const x = starts(columns, zone.gapX)
	const y = starts(rows, zone.gapY)
	const boxes = new Map<string, Box>()
	for (const item of zones) {
		const [column, row] = item.at
		const span = item.span ?? 1
		const box = {
			h: rows[row] ?? 0,
			w: sum(columns.slice(column, column + span)) + zone.gapX * (span - 1),
			x: x[column] ?? 0,
			y: y[row] ?? 0
		}
		boxes.set(item.id, box)
		const across = item.columns ?? 1
		const space = across > 1 ? (box.w - zone.side * 2 - across * card.w) / (across - 1) : 0
		const lines = Math.ceil(item.services.length / across)
		const spare = box.h - zone.top - zone.bottom - lines * card.h
		const between = lines > 1 ? Math.min(spare / (lines - 1), card.h) : 0
		const middle = (spare - between * (lines - 1)) / 2
		item.services.forEach((service, index) =>
			boxes.set(service.id, {
				h: card.h,
				w: card.w,
				x: box.x + zone.side + (index % across) * (card.w + space),
				y: box.y + zone.top + middle + Math.floor(index / across) * (card.h + between)
			})
		)
	}
	return boxes
}

/** Leaves from the side that faces the other box, so lines stay short. */
export function facing(from: Box, to: Box): [out: Side, into: Side] {
	if (from.x + from.w <= to.x) return ['r', 'l']
	if (to.x + to.w <= from.x) return ['l', 'r']
	return from.y < to.y ? ['b', 't'] : ['t', 'b']
}

/** Reading order wins here: along a row, or down to the next one. */
export function onward(from: Box, to: Box): [out: Side, into: Side] {
	if (to.y >= from.y + from.h) return ['b', 't']
	if (to.y + to.h <= from.y) return ['t', 'b']
	return facing(from, to)
}

const table = { foot: 42, gapX: 96, gapY: 52, head: 64, row: 35, w: 272 }

/** How far down a table its nth column sits. */
export const rowMiddle = (index: number) => table.head + table.row * (index + 0.5)

export function arrangeTables({ tables }: DataModel) {
	const boxes = new Map<string, Box>()
	const columns = new Set(tables.map((item) => item.at[0]))
	for (const column of columns) {
		let y = 0
		for (const item of tables.filter((one) => one.at[0] === column).toSorted((a, b) => a.at[1] - b.at[1])) {
			const h = table.head + item.columns.length * table.row + (item.more ? table.foot : 6)
			boxes.set(item.name, { h, w: table.w, x: column * (table.w + table.gapX), y })
			y += h + table.gapY
		}
	}
	return boxes
}

export const step = { choice: 200, gapX: 118, gapY: 130, h: 322, w: 324 }

export function arrangeJourney({ rows }: Journey) {
	const boxes = new Map<string, Box>()
	rows.forEach((row, line) =>
		row.forEach((item, column) => {
			if (!item) return
			const x = column * (step.w + step.gapX)
			const y = line * (step.h + step.gapY)
			boxes.set(
				item.id,
				item.ask === undefined
					? { h: step.h, w: step.w, x, y }
					: {
							h: step.choice,
							w: step.choice,
							x: x + (step.w - step.choice) / 2,
							y: y + (step.h - step.choice) / 2
						}
			)
		})
	)
	const all = rows.flat().filter((item) => item !== null)
	const links = all.flatMap((item, index) => {
		const after = all[index + 1]
		const next = item.next ?? (after ? [{ to: after.id }] : [])
		return next.map((link) => ({
			from: item.id,
			label: 'label' in link ? link.label : undefined,
			to: link.to
		}))
	})
	return { boxes, links }
}
