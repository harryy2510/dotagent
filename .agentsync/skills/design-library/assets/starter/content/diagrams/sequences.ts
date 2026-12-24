import type { Sequence } from '@/diagrams/types'

const phone = { id: 'phone', logo: 'expo', name: 'Technician app' } as const
const api = { id: 'api', logo: 'fargate', name: 'API' } as const
const queue = { id: 'queue', logo: 'sqs', name: 'Queue' } as const
const worker = { id: 'worker', logo: 'lambda', name: 'Worker' } as const

export const sendingChanges: Sequence = {
	lanes: [
		{ id: 'store', logo: 'phone', name: 'Phone storage' },
		phone,
		api,
		{ id: 'database', logo: 'aurora', name: 'Database' },
		{ id: 'board', logo: 'react', name: 'Dispatch board' }
	],
	steps: [
		{
			from: 'phone',
			note: 'With an id, a number and the version it started from',
			text: 'Saves the change first',
			to: 'store'
		},
		{ from: 'store', text: 'Signal is back: oldest changes first', to: 'phone' },
		{ from: 'phone', note: 'Up to 50 at a time', text: 'Sends the waiting changes', to: 'api' },
		{
			from: 'api',
			note: 'In one transaction for each visit',
			text: 'Adds new ids, skips ones it has',
			to: 'database'
		},
		{ from: 'database', text: 'Accepted, or changed by the office too', to: 'api' },
		{ from: 'api', text: 'Pushes the new status', to: 'board' },
		{ from: 'api', text: 'Answers for every change', to: 'phone' },
		{ from: 'phone', note: 'Never before the answer', text: 'Forgets what was accepted', to: 'store' }
	]
}

export const takingPayment: Sequence = {
	lanes: [
		phone,
		api,
		{ id: 'stripe', logo: 'stripe', name: 'Stripe' },
		queue,
		worker,
		{ id: 'books', logo: 'quickbooks', name: 'QuickBooks' }
	],
	steps: [
		{ from: 'phone', note: 'Total and signature, no card', text: 'Finishes the visit', to: 'api' },
		{
			from: 'api',
			note: 'An id for each attempt stops a second charge',
			text: 'Asks for a payment',
			to: 'stripe'
		},
		{ from: 'api', text: 'Hands over the payment to collect', to: 'phone' },
		{ from: 'phone', text: 'The customer taps their card', to: 'stripe' },
		{
			from: 'stripe',
			note: 'Signed, and checked before anything else',
			text: 'Tells Acme it was paid',
			to: 'api'
		},
		{ from: 'api', text: 'Shows it as paid', to: 'phone' },
		{ from: 'api', text: 'Queues the rest', to: 'queue' },
		{ from: 'queue', text: 'Hands over one job', to: 'worker' },
		{ from: 'worker', text: 'Sends the paid invoice', to: 'books' }
	]
}

export const customerUpdates: Sequence = {
	lanes: [
		phone,
		api,
		queue,
		worker,
		{ id: 'twilio', logo: 'twilio', name: 'Twilio' },
		{ id: 'customer', logo: 'home', name: 'Customer' }
	],
	steps: [
		{ from: 'phone', text: 'Maria taps “On my way”', to: 'api' },
		{ from: 'api', note: 'Saved before anything is sent', text: 'Queues one text', to: 'queue' },
		{ from: 'queue', text: 'Hands it over', to: 'worker' },
		{
			from: 'worker',
			note: 'Quiet hours, or a customer who said stop',
			text: 'Checks it may be sent',
			to: 'worker'
		},
		{ from: 'worker', text: 'Sends the text and link', to: 'twilio' },
		{ from: 'twilio', text: 'Maria arrives in 12 minutes', to: 'customer' }
	]
}
