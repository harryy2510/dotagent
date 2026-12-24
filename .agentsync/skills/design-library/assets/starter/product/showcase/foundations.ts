/** The colors shown on the Color page, by group. The values are read from tokens.css. */
export const colorGroups = {
	alert: ['danger-soft'],
	brand: ['primary', 'primary-hover', 'ink'],
	status: ['scheduled', 'traveling', 'working', 'waiting', 'done'],
	surface: ['background', 'card', 'muted', 'border', 'input']
} as const

/** The text color on top, where it is not the same name with `-foreground`. */
export const textOn: Record<string, string> = {
	background: 'foreground',
	card: 'foreground',
	'danger-soft': 'danger',
	muted: 'muted-foreground',
	'primary-hover': 'primary-foreground'
}

export const typeScale = [
	{
		about: 'Page title on a phone',
		className: 'text-[30px] leading-tight font-extrabold tracking-[-0.025em]',
		name: 'Title',
		size: '30 / 36',
		text: 'Four visits today'
	},
	{
		about: 'The one amount that matters',
		className: 'text-[32px] leading-none font-extrabold tracking-[-0.03em] tabular-nums',
		name: 'Amount',
		size: '32 / 32',
		text: '$288.40'
	},
	{
		about: 'Sections and cards',
		className: 'text-lg font-bold',
		name: 'Heading',
		size: '18 / 28',
		text: 'No heating upstairs'
	},
	{
		about: 'Everything people read',
		className: 'max-w-[320px] text-[15px]',
		name: 'Body',
		size: '15 / 22',
		text: 'The boiler is in the basement, behind the washing machine. There is no phone signal down there, so call before you go in.'
	},
	{
		about: 'Times and short facts',
		className: 'text-sm font-semibold',
		name: 'Label',
		size: '14 / 20',
		text: '10:00 AM to 12:00 PM'
	},
	{
		about: 'Details beside a label',
		className: 'text-[13px]',
		name: 'Small',
		size: '13 / 18',
		text: 'Daniel Osei, 8 Mill Street'
	}
]

export const spaces = [4, 8, 12, 16, 20, 24, 32, 48]

export const corners = [
	{ about: 'Buttons, fields, notices', name: '10', radius: 10 },
	{ about: 'Cards and lists', name: '12', radius: 12 },
	{ about: 'Statuses and avatars', name: 'Full', radius: 99 }
]

/** Everything on the Downloads page. `scripts/downloads.ts` makes these files. */
export const downloads = [
	{ about: 'Tokens, components and logos', name: 'design-system.zip' },
	{ about: 'Colors and shape, for the web', name: 'tokens.css' },
	{ about: 'The same tokens, for Figma and other tools', name: 'tokens.json' },
	{ about: 'The mark on yellow', name: 'mark.svg' },
	{ about: 'For light backgrounds, one color', name: 'mark-black.svg' },
	{ about: 'For dark backgrounds, one color', name: 'mark-white.svg' }
]
