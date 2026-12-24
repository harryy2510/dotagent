import type { Diagram } from '@/lib/describe'
import type { DataModel, Journey, Sequence, SystemMap } from '@/diagrams/types'

import { basementVisit, callToDoor } from './journeys'
import { everything, offlineChanges } from './models'
import { customerUpdates, sendingChanges, takingPayment } from './sequences'
import { production } from './systems'

/* The name on the left is what a page writes: <System of="production" /> */
export const systems: Record<string, SystemMap> = { production }
export const models: Record<string, DataModel> = { everything, 'offline-changes': offlineChanges }
export const journeys: Record<string, Journey> = {
	'basement-visit': basementVisit,
	'call-to-door': callToDoor
}
export const sequences: Record<string, Sequence> = {
	'customer-updates': customerUpdates,
	'sending-changes': sendingChanges,
	'taking-payment': takingPayment
}

export const diagrams: Record<string, Diagram> = { ...systems, ...models, ...journeys, ...sequences }
