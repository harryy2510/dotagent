import { CircleAlertIcon, CloudOffIcon, InfoIcon, RefreshCwIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from './cn'

const kinds = {
	info: { icon: InfoIcon, look: 'bg-scheduled text-scheduled-foreground' },
	offline: { icon: CloudOffIcon, look: 'bg-night text-night-foreground' },
	problem: { icon: CircleAlertIcon, look: 'bg-danger-soft text-danger' },
	sending: { icon: RefreshCwIcon, look: 'bg-scheduled text-scheduled-foreground' }
} as const

export type NoticeProps = {
	/** A button or link that fixes the problem. */
	action?: ReactNode
	children?: ReactNode
	className?: string
	kind?: keyof typeof kinds
	title: string
}

/** Tells people about something on this screen that affects what they can do. */
export function Notice({ action, children, className, kind = 'info', title }: NoticeProps) {
	const { icon: Icon, look } = kinds[kind]
	return (
		<div
			className={cn('flex items-start gap-3 rounded-(--radius) px-4 py-3 text-[15px]', look, className)}
			role={kind === 'problem' ? 'alert' : 'status'}
		>
			<Icon aria-hidden className="mt-0.5 size-4.5 shrink-0" strokeWidth={2.3} />
			<div className="min-w-0 flex-1">
				<p className="font-semibold">{title}</p>
				{children ? <div className="mt-0.5 text-sm">{children}</div> : null}
			</div>
			{action}
		</div>
	)
}
