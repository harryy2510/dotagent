import { is } from 'drizzle-orm'
import { getTableConfig, PgTable } from 'drizzle-orm/pg-core'

import type { DataModel } from '@/diagrams/types'

type Table = DataModel['tables'][number]
/** Where a table goes and what it is for. `show` picks the columns worth drawing; the rest are counted. */
export type Place = Pick<Table, 'about' | 'at' | 'tone'> & { show?: string[] }

/**
 * Draws tables from the product's own Drizzle schema. It opens no connection. A table or column that was
 * renamed stops the build, so the picture cannot quietly go out of date.
 */
export function fromDrizzle(schema: Record<string, unknown>, places: Record<string, Place>): DataModel {
	const configs = new Map(
		Object.values(schema)
			.filter((value) => is(value, PgTable))
			.map((table) => {
				const config = getTableConfig(table)
				return [config.name, config] as const
			})
	)
	return {
		tables: Object.entries(places).map(([name, { show, ...place }]) => {
			const config = configs.get(name)
			if (!config) throw new Error(`The schema has no table called “${name}”`)
			const lost = show?.filter((column) => !config.columns.some((item) => item.name === column))
			if (lost?.length) throw new Error(`“${name}” has no column called ${lost.join(', ')}`)
			const links = new Map(
				config.foreignKeys.flatMap((key) => {
					const { columns, foreignTable } = key.reference()
					return columns.map((column) => [column.name, getTableConfig(foreignTable).name] as const)
				})
			)
			const keys = new Set([
				...config.columns.filter((column) => column.primary).map((column) => column.name),
				...config.primaryKeys.flatMap((key) => key.columns.map((column) => column.name))
			])
			const single = new Set([
				...(keys.size === 1 ? keys : []),
				...config.columns.filter((column) => column.isUnique).map((column) => column.name),
				...config.uniqueConstraints.flatMap(({ columns }) =>
					columns.length === 1 ? columns.map((column) => column.name) : []
				),
				...config.indexes.flatMap(({ config: index }) =>
					index.unique && !index.where && index.columns.length === 1
						? index.columns.flatMap((column) => ('name' in column && column.name ? [column.name] : []))
						: []
				)
			])
			const shown = config.columns.filter(
				(column) => !show || show.includes(column.name) || keys.has(column.name)
			)
			return {
				...place,
				columns: shown.map((column) => {
					const to = links.get(column.name)
					return {
						name: column.name,
						one: single.has(column.name),
						primary: keys.has(column.name),
						to: to && places[to] ? to : undefined,
						type: column.getSQLType()
					}
				}),
				more: config.columns.length - shown.length,
				name
			}
		})
	}
}
