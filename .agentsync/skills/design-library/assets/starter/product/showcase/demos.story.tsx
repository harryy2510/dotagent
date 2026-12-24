import { defineStoryFactory } from '@fumadocs/story/vite/client'
import { useState } from 'react'

import { Avatar as AvatarView } from '../ui/avatar'
import { Button as ButtonView, type ButtonProps } from '../ui/button'
import { Checkbox as CheckboxView, Segmented as SegmentedView, Switch as SwitchView } from '../ui/choice'
import { Field as FieldView } from '../ui/field'
import { Notice as NoticeView, type NoticeProps } from '../ui/notice'
import { Status as StatusView, type JobStatus } from '../ui/status'

import { Playground } from '@/kit/playground'

const { defineStory } = defineStoryFactory({ WithControl: Playground })

/* Each demo lists only the props worth trying. The full list is the component's own type. */

type ButtonDemo = Pick<ButtonProps, 'disabled'> & {
	children: string
	size: NonNullable<ButtonProps['size']>
	variant: NonNullable<ButtonProps['variant']>
}
const ButtonStory = (props: ButtonDemo) => <ButtonView {...props} />
export const button = defineStory({
	Component: ButtonStory,
	args: { initial: { children: 'Finish and get paid', size: 'large', variant: 'primary' } },
	displayName: 'Button'
})

const StatusStory = (props: { status: JobStatus }) => <StatusView {...props} />
export const status = defineStory({
	Component: StatusStory,
	args: { initial: { status: 'working' } },
	displayName: 'Status'
})

type FieldDemo = { disabled?: boolean; error?: string; help?: string; label: string; placeholder?: string }
const FieldStory = (props: FieldDemo) => <FieldView className="w-72 max-w-full" {...props} />
export const field = defineStory({
	Component: FieldStory,
	args: {
		initial: {
			error: '',
			help: 'We text updates to this number.',
			label: 'Phone number',
			placeholder: '555-0142'
		}
	},
	displayName: 'Field'
})

type CheckboxDemo = { disabled?: boolean; label: string; note?: string }
const CheckboxStory = (props: CheckboxDemo) => <CheckboxView defaultChecked {...props} />
export const checkbox = defineStory({
	Component: CheckboxStory,
	args: { initial: { label: 'Bleed the upstairs radiators', note: 'Start with the lowest one' } },
	displayName: 'Checkbox'
})

type SwitchDemo = { disabled?: boolean; label: string }
const SwitchStory = (props: SwitchDemo) => (
	<SwitchView className="w-72 max-w-full" defaultChecked {...props} />
)
export const toggle = defineStory({
	Component: SwitchStory,
	args: { initial: { label: 'Text the customer on the way' } },
	displayName: 'Switch'
})

function SegmentedStory({ label }: { label: string }) {
	const [value, setValue] = useState<'Day' | 'Week'>('Day')
	return <SegmentedView label={label} onChange={setValue} options={['Day', 'Week']} value={value} />
}
export const segmented = defineStory({
	Component: SegmentedStory,
	args: { initial: { label: 'View' } },
	displayName: 'Segmented'
})

type NoticeDemo = { children?: string; kind: NonNullable<NoticeProps['kind']>; title: string }
const NoticeStory = (props: NoticeDemo) => <NoticeView className="w-80 max-w-full" {...props} />
export const notice = defineStory({
	Component: NoticeStory,
	args: {
		initial: { children: 'Keep working. 3 changes will send later.', kind: 'offline', title: 'No signal' }
	},
	displayName: 'Notice'
})

const AvatarStory = (props: { name: string }) => <AvatarView {...props} />
export const avatar = defineStory({
	Component: AvatarStory,
	args: { initial: { name: 'Maria Santos' } },
	displayName: 'Avatar'
})
