import type { ScreenName } from '@product/screens'

import type { LogoName } from './logos'

export type Tone = 'amber' | 'blue' | 'green' | 'violet'

/** What the system runs on. Give each zone a place in the grid; the cards and lines are placed for you. */
export type SystemMap = {
	links: { from: string; label?: string; to: string }[]
	zones: {
		/** Column and row, counted from 0. */
		at: [column: number, row: number]
		/** How many cards sit side by side. */
		columns?: number
		id: string
		logo?: LogoName
		services: { about: string; id: string; logo: LogoName; name: string; role: string }[]
		/** How many grid columns the zone covers. */
		span?: number
		title: string
		tone: Tone
	}[]
}

export type DataModel = {
	tables: {
		about: string
		at: [column: number, row: number]
		columns: { name: string; one?: boolean; primary?: boolean; to?: string; type: string }[]
		/** Columns left out of the picture. */
		more?: number
		name: string
		tone: Tone
	}[]
}

export type JourneyStep = {
	ask?: never
	id: string
	next?: { label?: string; to: string }[]
	note: string
	screen: ScreenName
	title: string
}
export type JourneyChoice = { ask: string; id: string; next: { label?: string; to: string }[] }

/** Screens in the order people meet them, one array per row, with null for an empty place. Each links to the one after it unless `next` says otherwise. */
export type Journey = { rows: (JourneyChoice | JourneyStep | null)[][] }

/** Who talks to whom, from top to bottom. */
export type Sequence = {
	lanes: { id: string; logo: LogoName; name: string }[]
	/** A step with the same `from` and `to` is work done inside that lane. */
	steps: { from: string; note?: string; text: string; to: string }[]
}
