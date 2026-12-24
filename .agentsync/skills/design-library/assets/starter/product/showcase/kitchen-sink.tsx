import { CameraIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Avatar } from '../ui/avatar'
import { Button } from '../ui/button'
import { Checkbox, Segmented, Switch } from '../ui/choice'
import { Field } from '../ui/field'
import { Notice } from '../ui/notice'
import { Status, statuses, type JobStatus } from '../ui/status'

function Part({ children, title }: { children: ReactNode; title: string }) {
	return (
		<section>
			<h2>{title}</h2>
			<div>{children}</div>
		</section>
	)
}

/** Every component in every state, on one page. */
export function KitchenSink() {
	const [view, setView] = useState<'Day' | 'Week'>('Day')
	return (
		<div className="kitchen product not-prose">
			<Part title="Button">
				{(['primary', 'ink', 'secondary', 'quiet', 'danger'] as const).map((variant) => (
					<Button key={variant} variant={variant}>
						{
							{
								danger: 'Cancel visit',
								ink: 'Move visit',
								primary: 'Finish and get paid',
								quiet: 'Clear',
								secondary: 'Directions'
							}[variant]
						}
					</Button>
				))}
				<Button size="small" variant="secondary">
					Small
				</Button>
				<Button size="large">Large</Button>
				<Button aria-label="Take a photo" variant="secondary">
					<CameraIcon />
				</Button>
				<Button disabled>Not ready</Button>
			</Part>
			<Part title="Status">
				{(Object.keys(statuses) as JobStatus[]).map((name) => (
					<Status key={name} status={name} />
				))}
			</Part>
			<Part title="Field">
				<Field
					className="w-64"
					help="We text updates to this number."
					label="Phone number"
					placeholder="555-0142"
				/>
				<Field className="w-64" defaultValue="555-01" error="Two digits are missing." label="Phone number" />
				<Field className="w-48" defaultValue="85.00" label="Extra hour" prefix="$" />
				<Field className="w-48" defaultValue="Locked after signing" disabled label="Price" />
			</Part>
			<Part title="Checkbox and switch">
				<div className="grid w-64">
					<Checkbox defaultChecked label="Turn off the boiler" />
					<Checkbox label="Test the pump" note="Listen for a rattle" />
					<Checkbox defaultChecked disabled label="Signed by the customer" />
				</div>
				<div className="grid w-72">
					<Switch defaultChecked label="Text the customer on the way" />
					<Switch label="Ask for a photo of the problem" />
				</div>
			</Part>
			<Part title="Segmented">
				<Segmented label="View" onChange={setView} options={['Day', 'Week']} value={view} />
			</Part>
			<Part title="Notice">
				<div className="grid w-full gap-3 @2xl:grid-cols-2">
					<Notice kind="offline" title="No signal">
						Keep working. 3 changes will send later.
					</Notice>
					<Notice kind="sending" title="Sending 3 changes" />
					<Notice kind="problem" title="The card was declined">
						Ask for another card, or take cash.
					</Notice>
					<Notice title="The office moved your 1:00 PM visit to 1:30 PM" />
				</div>
			</Part>
			<Part title="Avatar">
				{['Maria Santos', 'Owen Clarke', 'Priya Raman', 'Tom Becker', 'Lucy Hale'].map((name) => (
					<Avatar key={name} name={name} />
				))}
			</Part>
		</div>
	)
}
