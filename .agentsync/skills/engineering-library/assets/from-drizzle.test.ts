import { integer, pgTable, text, uniqueIndex } from 'drizzle-orm/pg-core'
import { expect, test } from 'vite-plus/test'

import { fromDrizzle, type Place } from '@/diagrams/from-drizzle'

const customers = pgTable('customer', { id: text('id').primaryKey(), email: text('email').notNull() })
const invoices = pgTable('invoice', {
	customerId: text('customer_id').references(() => customers.id),
	id: text('id').primaryKey(),
	orderId: text('order_id').unique(),
	totalCents: integer('total_cents').notNull()
})
const schema = { customers, helper: () => null, invoices }
const customer: Place = { about: 'Who pays', at: [0, 0], tone: 'blue' }
const invoice: Place = { about: 'What they pay', at: [1, 0], tone: 'violet' }

test('draws names, types, keys and links from the schema', () => {
	const [, drawn] = fromDrizzle(schema, {
		customer,
		invoice: { ...invoice, show: ['id', 'customer_id', 'order_id'] }
	}).tables
	expect(drawn).toMatchObject({ more: 1, name: 'invoice' })
	expect(drawn?.columns).toEqual([
		{ name: 'customer_id', one: false, primary: false, to: 'customer', type: 'text' },
		{ name: 'id', one: true, primary: true, to: undefined, type: 'text' },
		{ name: 'order_id', one: true, primary: false, to: undefined, type: 'text' }
	])
})

test('a link that is also the primary key, or has a unique index, is one to one', () => {
	const profiles = pgTable('profile', {
		customerId: text('customer_id')
			.primaryKey()
			.references(() => customers.id)
	})
	const wallets = pgTable(
		'wallet',
		{ customerId: text('customer_id').references(() => customers.id), id: text('id').primaryKey() },
		(table) => [uniqueIndex().on(table.customerId)]
	)
	const { tables } = fromDrizzle(
		{ customers, profiles, wallets },
		{ customer, profile: invoice, wallet: invoice }
	)
	expect(tables.slice(1).map((table) => table.columns.find((column) => column.to)?.one)).toEqual([true, true])
})

test('a link to a table outside the picture is left out', () => {
	expect(fromDrizzle(schema, { invoice }).tables[0]?.columns.some((column) => column.to)).toBe(false)
})

test('a renamed table or column stops the build', () => {
	expect(() => fromDrizzle(schema, { bill: invoice })).toThrow('no table called “bill”')
	expect(() => fromDrizzle(schema, { invoice: { ...invoice, show: ['amount'] } })).toThrow(
		'no column called amount'
	)
})
