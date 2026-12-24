import type { DataModel, Journey, Sequence, SystemMap } from '@/diagrams/types'

export type Diagram = DataModel | Journey | Sequence | SystemMap

/** A diagram as sentences, for screen readers and for agents reading the page as Markdown. */
export function describe(diagram: Diagram): string[] {
	if ('zones' in diagram) {
		const names = new Map(
			diagram.zones.flatMap((zone) => [
				[zone.id, zone.title] as const,
				...zone.services.map((item) => [item.id, item.name] as const)
			])
		)
		return [
			...diagram.zones.flatMap((zone) =>
				zone.services.map((item) => `${zone.title}: ${item.name}. ${item.about}`)
			),
			...diagram.links.map(
				(link) => `${names.get(link.from)} to ${names.get(link.to)}${link.label ? `: ${link.label}` : ''}.`
			)
		]
	}
	if ('tables' in diagram)
		return diagram.tables.map((table) => {
			const columns = table.columns.map(
				(column) => `${column.name} (${column.type}${column.to ? `, points to ${column.to}` : ''})`
			)
			return `${table.name}: ${table.about}. Columns: ${columns.join(', ')}.`
		})
	if ('lanes' in diagram) {
		const names = new Map(diagram.lanes.map((lane) => [lane.id, lane.name]))
		return diagram.steps.map(
			(step, index) =>
				`${index + 1}. ${names.get(step.from)}${step.from === step.to ? '' : ` to ${names.get(step.to)}`}: ${step.text}.${step.note ? ` ${step.note}` : ''}`
		)
	}
	const all = diagram.rows.flat().filter((item) => item !== null)
	const name = (id: string) => {
		const item = all.find((one) => one.id === id)
		return item ? (item.ask ?? item.title) : id
	}
	return all.map((item) =>
		item.ask === undefined
			? `${item.title}: ${item.note}.`
			: `${item.ask} ${item.next.map((next) => `${next.label ?? 'Then'}: ${name(next.to)}`).join('. ')}.`
	)
}
