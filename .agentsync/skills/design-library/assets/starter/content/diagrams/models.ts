import type { DataModel } from '@/diagrams/types'

const visits: DataModel['tables'][number] = {
	about: 'One trip to one address',
	at: [1, 0],
	columns: [
		{ name: 'id', primary: true, type: 'uuid' },
		{ name: 'company_id', type: 'uuid' },
		{ name: 'customer_id', to: 'customers', type: 'uuid' },
		{ name: 'technician_id', to: 'technicians', type: 'uuid' },
		{ name: 'starts_at', type: 'timestamptz' },
		{ name: 'status', type: 'visit_status' },
		{ name: 'version', type: 'int' }
	],
	more: 6,
	name: 'visits',
	tone: 'amber'
}
const customers: DataModel['tables'][number] = {
	about: 'Who asked for the work',
	at: [0, 0],
	columns: [
		{ name: 'id', primary: true, type: 'uuid' },
		{ name: 'company_id', type: 'uuid' },
		{ name: 'name', type: 'text' },
		{ name: 'phone', type: 'text' },
		{ name: 'address', type: 'text' }
	],
	more: 4,
	name: 'customers',
	tone: 'blue'
}
const technicians: DataModel['tables'][number] = {
	about: 'Who does the work',
	at: [0, 1],
	columns: [
		{ name: 'id', primary: true, type: 'uuid' },
		{ name: 'company_id', type: 'uuid' },
		{ name: 'name', type: 'text' },
		{ name: 'trades', type: 'trade[]' }
	],
	more: 5,
	name: 'technicians',
	tone: 'blue'
}
const changes: DataModel['tables'][number] = {
	about: 'Every change, office or phone',
	at: [2, 1],
	columns: [
		{ name: 'id', primary: true, type: 'uuid' },
		{ name: 'visit_id', to: 'visits', type: 'uuid' },
		{ name: 'company_id', type: 'uuid' },
		{ name: 'source', type: 'change_source' },
		{ name: 'field', type: 'text' },
		{ name: 'value', type: 'jsonb' },
		{ name: 'based_on', type: 'int' },
		{ name: 'device_id', type: 'uuid' },
		{ name: 'sequence', type: 'bigint' },
		{ name: 'made_at', type: 'timestamptz' },
		{ name: 'result', type: 'change_result' }
	],
	name: 'visit_changes',
	tone: 'green'
}

export const everything: DataModel = {
	tables: [
		customers,
		technicians,
		visits,
		{
			about: 'Pictures from the job',
			at: [1, 1],
			columns: [
				{ name: 'id', primary: true, type: 'uuid' },
				{ name: 'visit_id', to: 'visits', type: 'uuid' },
				{ name: 'company_id', type: 'uuid' },
				{ name: 'file_key', type: 'text' },
				{ name: 'taken_at', type: 'timestamptz' }
			],
			more: 1,
			name: 'photos',
			tone: 'amber'
		},
		{
			about: 'What the customer agreed to pay',
			at: [2, 0],
			columns: [
				{ name: 'id', primary: true, type: 'uuid' },
				{ name: 'visit_id', one: true, to: 'visits', type: 'uuid' },
				{ name: 'company_id', type: 'uuid' },
				{ name: 'total_cents', type: 'bigint' },
				{ name: 'signed_at', type: 'timestamptz' },
				{ name: 'status', type: 'invoice_status' }
			],
			more: 4,
			name: 'invoices',
			tone: 'violet'
		},
		changes,
		{
			about: 'Money that moved',
			at: [3, 0],
			columns: [
				{ name: 'id', primary: true, type: 'uuid' },
				{ name: 'invoice_id', to: 'invoices', type: 'uuid' },
				{ name: 'company_id', type: 'uuid' },
				{ name: 'amount_cents', type: 'bigint' },
				{ name: 'stripe_id', type: 'text' },
				{ name: 'status', type: 'payment_status' }
			],
			more: 2,
			name: 'payments',
			tone: 'violet'
		}
	]
}

export const offlineChanges: DataModel = {
	tables: [
		{ ...visits, at: [0, 0], columns: visits.columns.map((column) => ({ ...column, to: undefined })) },
		{ ...changes, at: [1, 0] },
		{
			about: 'Shown on the Two versions screen',
			at: [2, 0],
			columns: [
				{ name: 'id', primary: true, type: 'uuid' },
				{ name: 'change_id', one: true, to: 'visit_changes', type: 'uuid' },
				{ name: 'company_id', type: 'uuid' },
				{ name: 'office_value', type: 'jsonb' },
				{ name: 'phone_value', type: 'jsonb' },
				{ name: 'picked', type: 'text' },
				{ name: 'picked_by', type: 'uuid' }
			],
			name: 'change_conflicts',
			tone: 'violet'
		}
	]
}
