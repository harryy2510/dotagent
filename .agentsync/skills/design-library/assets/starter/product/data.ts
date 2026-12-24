import type { JobStatus } from './ui/status'

export type Visit = {
	id: string
	address: string
	customer: string
	/** Hours after midnight, so 9.5 is half past nine. */
	end: number
	job: string
	note: string
	phone: string
	start: number
	status: JobStatus
	technician: string
}

export const technicians = [
	{ name: 'Maria Santos', trade: 'Heating' },
	{ name: 'Owen Clarke', trade: 'Plumbing' },
	{ name: 'Priya Raman', trade: 'Electrical' },
	{ name: 'Tom Becker', trade: 'Heating' },
	{ name: 'Lucy Hale', trade: 'Plumbing' }
]

export const visits: Visit[] = [
	{
		id: 'v1',
		address: '14 Orchard Lane',
		customer: 'Helen Marsh',
		end: 9.5,
		job: 'Boiler service',
		note: 'Side gate is open. Boiler is in the garage.',
		phone: '555-0142',
		start: 8,
		status: 'done',
		technician: 'Maria Santos'
	},
	{
		id: 'v2',
		address: '8 Mill Street',
		customer: 'Daniel Osei',
		end: 12,
		job: 'No heating upstairs',
		note: 'Boiler is in the basement. No phone signal down there.',
		phone: '555-0117',
		start: 10,
		status: 'working',
		technician: 'Maria Santos'
	},
	{
		id: 'v3',
		address: '31 Station Road',
		customer: 'Ruth Keller',
		end: 14.5,
		job: 'Thermostat swap',
		note: 'Call when you are ten minutes away.',
		phone: '555-0163',
		start: 13,
		status: 'scheduled',
		technician: 'Maria Santos'
	},
	{
		id: 'v4',
		address: '2 Harbor View',
		customer: 'Sam Whitlock',
		end: 16.5,
		job: 'Radiator leak',
		note: 'Bucket under it for now. Second floor.',
		phone: '555-0190',
		start: 15,
		status: 'scheduled',
		technician: 'Maria Santos'
	},
	{
		id: 'v5',
		address: '77 Elm Grove',
		customer: 'Nora Finch',
		end: 9.5,
		job: 'Clogged drain',
		note: 'Shared driveway, park on the street.',
		phone: '555-0125',
		start: 8,
		status: 'done',
		technician: 'Owen Clarke'
	},
	{
		id: 'v6',
		address: '5 Canal Walk',
		customer: 'Corner Table',
		end: 12,
		job: 'Dishwasher feed',
		note: 'Come to the back door. Closed until two.',
		phone: '555-0178',
		start: 10,
		status: 'waiting',
		technician: 'Owen Clarke'
	},
	{
		id: 'v7',
		address: '19 Park Rise',
		customer: 'Imran Shah',
		end: 16,
		job: 'Outdoor faucet',
		note: 'Dog is friendly.',
		phone: '555-0131',
		start: 14.5,
		status: 'scheduled',
		technician: 'Owen Clarke'
	},
	{
		id: 'v8',
		address: '60 Main Street',
		customer: 'Fold Books',
		end: 12.5,
		job: 'Shop lighting',
		note: 'Keys at the counter.',
		phone: '555-0156',
		start: 9,
		status: 'working',
		technician: 'Priya Raman'
	},
	{
		id: 'v9',
		address: '3 Chapel Row',
		customer: 'Alice Boone',
		end: 15.5,
		job: 'Panel inspection',
		note: 'Older wiring, built in 1962.',
		phone: '555-0149',
		start: 13.5,
		status: 'scheduled',
		technician: 'Priya Raman'
	},
	{
		id: 'v10',
		address: '41 Quarry Hill',
		customer: 'George Pike',
		end: 11.5,
		job: 'Boiler install',
		note: 'Old boiler already removed.',
		phone: '555-0184',
		start: 8,
		status: 'working',
		technician: 'Tom Becker'
	},
	{
		id: 'v11',
		address: '12 Ferry Lane',
		customer: 'Mei Tanaka',
		end: 14.5,
		job: 'Annual check',
		note: 'Landlord needs the report.',
		phone: '555-0108',
		start: 13,
		status: 'scheduled',
		technician: 'Tom Becker'
	},
	{
		id: 'v12',
		address: '9 Weaver Court',
		customer: 'Joel Adeyemi',
		end: 12,
		job: 'Leaking shower',
		note: 'Apartment 4, buzzer is broken. Call instead.',
		phone: '555-0172',
		start: 10.5,
		status: 'traveling',
		technician: 'Lucy Hale'
	},
	{
		id: 'v13',
		address: '26 Rose Hill',
		customer: 'Clara Voss',
		end: 15,
		job: 'Water heater',
		note: 'Attic access, ladder on site.',
		phone: '555-0195',
		start: 12.5,
		status: 'scheduled',
		technician: 'Lucy Hale'
	}
]

export const unassigned = [
	{
		id: 'u1',
		customer: 'Peter Lund',
		job: 'Burst pipe',
		since: 'Called 20 minutes ago',
		trade: 'Plumbing',
		urgent: true
	},
	{
		id: 'u2',
		customer: 'Hana Weiss',
		job: 'Boiler noise',
		since: 'Called this morning',
		trade: 'Heating',
		urgent: false
	},
	{
		id: 'u3',
		customer: 'Dot Laundry',
		job: 'Breaker keeps tripping',
		since: 'Called yesterday',
		trade: 'Electrical',
		urgent: false
	}
]

export function clock(hour: number) {
	const whole = Math.floor(hour)
	const minutes = Math.round((hour - whole) * 60)
	return `${whole % 12 || 12}:${String(minutes).padStart(2, '0')} ${whole < 12 ? 'AM' : 'PM'}`
}

export const money = (cents: number) =>
	new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' }).format(cents / 100)

export const bill = [
	{ cents: 12000, name: 'Visit and first hour' },
	{ cents: 8500, name: 'Extra hour' },
	{ cents: 6450, name: 'Circulation pump' },
	{ cents: 1890, name: 'Pipe fittings' },
	{ cents: 0, name: 'Tax' }
]

export const steps = [
	'Turn off the boiler',
	'Check the pressure',
	'Bleed the upstairs radiators',
	'Test the pump',
	'Photograph the reading'
]

type Day = { jobs: Record<string, string[]>; name: string; today?: boolean }

export const week: Day[] = [
	{
		jobs: {
			'Lucy Hale': ['Kitchen faucet', 'Slow drain'],
			'Maria Santos': ['Boiler service', 'No hot water', 'Annual check'],
			'Owen Clarke': ['Toilet replacement'],
			'Priya Raman': ['Yard lights', 'New outlet'],
			'Tom Becker': ['Boiler removal']
		},
		name: 'Mon 2'
	},
	{ jobs: {}, name: 'Tue 3, today', today: true },
	{
		jobs: {
			'Lucy Hale': ['Water heater'],
			'Maria Santos': ['Underfloor heating'],
			'Owen Clarke': ['Burst pipe', 'Outdoor faucet'],
			'Priya Raman': ['Breaker panel'],
			'Tom Becker': ['Boiler install']
		},
		name: 'Wed 4'
	},
	{
		jobs: {
			'Lucy Hale': ['Bathroom remodel'],
			'Maria Santos': ['Thermostat', 'Radiator valve'],
			'Priya Raman': ['Shop lighting'],
			'Tom Becker': ['Annual check', 'Flue repair']
		},
		name: 'Thu 5'
	},
	{
		jobs: {
			'Lucy Hale': ['Bathroom remodel'],
			'Maria Santos': ['Boiler service'],
			'Owen Clarke': ['Drain inspection', 'Leaking faucet'],
			'Priya Raman': ['Smoke alarms', 'Range circuit']
		},
		name: 'Fri 6'
	}
]
