import type { ComponentType } from 'react'

import { BoardScreen } from './board'
import { ConflictScreen, JobScreen, PhoneApp, SignScreen, TodayScreen } from './phone'
import { TrackingScreen } from './tracking'

type Size = 'desktop' | 'phone' | 'tablet'
/** `sizes` lists what a screen was designed for, its main one first. The viewer offers nothing else. */
type Screen = { sizes: [main: Size, ...others: Size[]]; title: string; View: ComponentType }

/** Every screen the library can show, by name. */
const list = {
	board: { sizes: ['desktop', 'tablet'], title: 'Dispatch board', View: BoardScreen },
	'board-open': {
		sizes: ['desktop', 'tablet'],
		title: 'Dispatch board, whole day',
		View: () => <BoardScreen selected={null} />
	},
	conflict: { sizes: ['phone'], title: 'Two versions', View: ConflictScreen },
	job: { sizes: ['phone'], title: 'Job', View: JobScreen },
	'job-offline': { sizes: ['phone'], title: 'Job, no signal', View: () => <JobScreen offline /> },
	phone: { sizes: ['phone'], title: 'Technician app', View: PhoneApp },
	'phone-offline': { sizes: ['phone'], title: 'Technician app, no signal', View: () => <PhoneApp offline /> },
	sign: { sizes: ['phone'], title: 'Review and sign', View: () => <SignScreen signed /> },
	'sign-offline': { sizes: ['phone'], title: 'Sign, no signal', View: () => <SignScreen offline signed /> },
	today: { sizes: ['phone'], title: 'Today', View: TodayScreen },
	'today-offline': { sizes: ['phone'], title: 'Today, no signal', View: () => <TodayScreen offline /> },
	tracking: { sizes: ['phone', 'tablet', 'desktop'], title: 'Customer tracking', View: TrackingScreen }
} satisfies Record<string, Screen>

export type ScreenName = keyof typeof list

export const screens: Record<ScreenName, Screen> = list

export const isScreen = (name: string): name is ScreenName => name in list
