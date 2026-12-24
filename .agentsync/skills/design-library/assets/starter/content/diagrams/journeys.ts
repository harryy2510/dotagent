import type { Journey } from '@/diagrams/types'

export const basementVisit: Journey = {
	rows: [
		[
			{ id: 'day', note: 'Today is already on the phone', screen: 'today', title: 'Opens the day' },
			{
				id: 'basement',
				note: 'Every tick is saved there',
				screen: 'job-offline',
				title: 'Works without signal'
			},
			{ id: 'signs', note: 'It is sent when signal is back', screen: 'sign-offline', title: 'Daniel signs' },
			{
				ask: 'Did the office change it too?',
				id: 'both',
				next: [
					{ label: 'No', to: 'board' },
					{ label: 'Yes', to: 'pick' }
				]
			}
		],
		[
			null,
			null,
			{
				id: 'pick',
				next: [{ to: 'board' }],
				note: 'One question, two buttons',
				screen: 'conflict',
				title: 'Picks one'
			},
			{ id: 'board', next: [], note: 'The office sees the new time', screen: 'board', title: 'Up to date' }
		]
	]
}

export const callToDoor: Journey = {
	rows: [
		[
			{ id: 'booked', note: 'The office gives him 10:00', screen: 'board', title: 'Daniel calls' },
			{ id: 'day', note: 'It is in her day at once', screen: 'today', title: 'Maria sees it' },
			{ id: 'tracking', note: 'A link, sent by text', screen: 'tracking', title: 'Daniel can watch' },
			{ id: 'job', next: [], note: 'Note and checklist are there', screen: 'job', title: 'Work starts' }
		]
	]
}
