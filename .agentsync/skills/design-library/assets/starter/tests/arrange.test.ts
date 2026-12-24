import { expect, test } from 'vite-plus/test'

import { arrangeJourney, arrangeSystem, arrangeTables, facing, onward, type Box } from '@/diagrams/arrange'

import { journeys, models, systems } from '../content/diagrams'

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
const collisions = (boxes: [string, Box][]) =>
	boxes.flatMap(([name, box], index) =>
		boxes.slice(index + 1).flatMap(([other, near]) => (overlap(box, near) ? [`${name} on ${other}`] : []))
	)

test.each(Object.entries(systems))('%s: cards stay inside their zone and never touch', (_, map) => {
	const boxes = arrangeSystem(map)
	expect(collisions(map.zones.map((zone) => [zone.id, boxes.get(zone.id)!]))).toEqual([])
	for (const zone of map.zones) {
		const outer = boxes.get(zone.id)!
		const cards = zone.services.map((item): [string, Box] => [item.id, boxes.get(item.id)!])
		expect(collisions(cards)).toEqual([])
		for (const [, card] of cards) {
			expect(card.x).toBeGreaterThan(outer.x)
			expect(card.y).toBeGreaterThan(outer.y)
			expect(card.x + card.w).toBeLessThan(outer.x + outer.w)
			expect(card.y + card.h).toBeLessThan(outer.y + outer.h)
		}
	}
})

test.each(Object.entries(systems))('%s: every line joins two parts that exist', (_, map) => {
	const boxes = arrangeSystem(map)
	expect(map.links.filter((link) => !boxes.has(link.from) || !boxes.has(link.to))).toEqual([])
})

test.each(Object.entries(models))('%s: tables never touch, and every link has a table', (_, model) => {
	const boxes = arrangeTables(model)
	expect(collisions([...boxes])).toEqual([])
	expect(
		model.tables.flatMap((table) => table.columns.filter((column) => column.to && !boxes.has(column.to)))
	).toEqual([])
})

test.each(Object.entries(journeys))(
	'%s: steps never touch, and every step leads somewhere real',
	(_, journey) => {
		const { boxes, links } = arrangeJourney(journey)
		expect(collisions([...boxes])).toEqual([])
		expect(links.filter((link) => !boxes.has(link.to))).toEqual([])
	}
)

test('lines leave from the side that faces the other part', () => {
	const at = (x: number, y: number): Box => ({ h: 10, w: 10, x, y })
	expect(facing(at(0, 0), at(50, 0))).toEqual(['r', 'l'])
	expect(facing(at(50, 0), at(0, 0))).toEqual(['l', 'r'])
	expect(facing(at(0, 0), at(0, 50))).toEqual(['b', 't'])
	expect(onward(at(50, 0), at(0, 50))).toEqual(['b', 't'])
	expect(onward(at(0, 0), at(50, 0))).toEqual(['r', 'l'])
})
