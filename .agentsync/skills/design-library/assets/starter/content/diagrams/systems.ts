import type { SystemMap } from '@/diagrams/types'

export const production: SystemMap = {
	links: [
		{ from: 'board', to: 'edge' },
		{ from: 'phone', to: 'edge' },
		{ from: 'tracking', to: 'edge' },
		{ from: 'edge', to: 'api' },
		{ from: 'edge', to: 'files' },
		{ from: 'api', to: 'database' },
		{ from: 'api', to: 'queue' },
		{ from: 'queue', to: 'workers' },
		{ from: 'workers', to: 'database' },
		{ from: 'aws', label: 'payments, texts, maps', to: 'outside' }
	],
	zones: [
		{
			at: [0, 0],
			id: 'people',
			services: [
				{
					about: 'A React app the office keeps open all day. It gets live updates over one socket.',
					id: 'board',
					logo: 'react',
					name: 'Dispatch board',
					role: 'Office, on a desktop'
				},
				{
					about: 'One Expo app for iPhone and Android. It keeps today’s visits in SQLite on the phone.',
					id: 'phone',
					logo: 'expo',
					name: 'Technician app',
					role: 'iPhone and Android'
				},
				{
					about:
						'A page opened from a text message. The link is a signed token that stops working after a week.',
					id: 'tracking',
					logo: 'home',
					name: 'Tracking page',
					role: 'For customers'
				}
			],
			title: 'Apps',
			tone: 'blue'
		},
		{
			at: [1, 0],
			columns: 3,
			id: 'aws',
			services: [
				{
					about: 'The only public entry. It serves the apps and photos, and passes API calls on.',
					id: 'edge',
					logo: 'cloudfront',
					name: 'CloudFront',
					role: 'Front door'
				},
				{
					about:
						'One TypeScript service behind a load balancer. It checks who is asking before every read and write.',
					id: 'api',
					logo: 'fargate',
					name: 'API',
					role: 'Two copies or more'
				},
				{
					about:
						'One queue for each kind of job: texts, emails, accounting. A failed job is tried five times, then kept for a person. Texts are dropped after an hour.',
					id: 'queue',
					logo: 'sqs',
					name: 'Queues',
					role: 'One per kind of job'
				},
				{
					about: 'Job photos and signed invoices. Every link to a file runs out after ten minutes.',
					id: 'files',
					logo: 's3',
					name: 'Files',
					role: 'Photos and invoices'
				},
				{
					about: 'Postgres with one standby in a second zone. Backed up all the time, for 35 days.',
					id: 'database',
					logo: 'aurora',
					name: 'Database',
					role: 'Postgres'
				},
				{
					about: 'Small functions, one per kind of job. They send texts, emails and invoices.',
					id: 'workers',
					logo: 'lambda',
					name: 'Workers',
					role: 'Send and tidy up'
				}
			],
			title: 'AWS, us-east-1',
			tone: 'amber'
		},
		{
			at: [0, 1],
			columns: 6,
			id: 'outside',
			services: [
				{
					about: 'Card payments and payouts. Card numbers go straight to Stripe and never reach Acme.',
					id: 'stripe',
					logo: 'stripe',
					name: 'Stripe',
					role: 'Cards and payouts'
				},
				{
					about: 'Texts to customers. While Twilio is down, texts wait in their queue for up to an hour.',
					id: 'twilio',
					logo: 'twilio',
					name: 'Twilio',
					role: 'Text messages'
				},
				{
					about: 'Addresses, driving times and the map on the tracking page.',
					id: 'maps',
					logo: 'googleMaps',
					name: 'Google Maps',
					role: 'Driving times'
				},
				{
					about: 'Paid invoices go to the company’s accounting as they are paid.',
					id: 'books',
					logo: 'quickbooks',
					name: 'QuickBooks',
					role: 'Accounting'
				},
				{
					about: 'Receipts and signed invoices, by email.',
					id: 'email',
					logo: 'resend',
					name: 'Resend',
					role: 'Email'
				},
				{
					about:
						'Errors from all three apps and the API. Names, addresses and phone numbers are removed first.',
					id: 'sentry',
					logo: 'sentry',
					name: 'Sentry',
					role: 'Errors'
				}
			],
			span: 2,
			title: 'Outside services',
			tone: 'violet'
		}
	]
}
