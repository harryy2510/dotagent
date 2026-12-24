import type { ScreenName } from '@product/screens'

import { JourneyCanvas } from '@/diagrams/journey'
import { SystemCanvas } from '@/diagrams/system'

import { journeys, systems } from '../../content/diagrams'
import { ScreenPicture } from './screen-picture'

export function SlideScreen({ of }: { of: ScreenName }) {
	return (
		<span className="shot">
			<ScreenPicture name={of} />
		</span>
	)
}

export function SlideSystem({ of }: { of: string }) {
	const map = systems[of]
	return map ? (
		<div className="slide-canvas">
			<SystemCanvas map={map} quiet />
		</div>
	) : null
}

export function SlideFlow({ of }: { of: string }) {
	const journey = journeys[of]
	return journey ? (
		<div className="slide-canvas">
			<JourneyCanvas journey={journey} quiet />
		</div>
	) : null
}
