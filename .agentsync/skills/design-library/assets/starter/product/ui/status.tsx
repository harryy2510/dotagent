import { CalendarIcon, CheckIcon, PackageIcon, TruckIcon, WrenchIcon } from 'lucide-react'

import { cn } from './cn'

export const statuses = {
	scheduled: { icon: CalendarIcon, look: 'bg-scheduled text-scheduled-foreground', name: 'Scheduled' },
	traveling: { icon: TruckIcon, look: 'bg-traveling text-traveling-foreground', name: 'On the way' },
	working: { icon: WrenchIcon, look: 'bg-working text-working-foreground', name: 'Working' },
	waiting: { icon: PackageIcon, look: 'bg-waiting text-waiting-foreground', name: 'Needs parts' },
	done: { icon: CheckIcon, look: 'bg-done text-done-foreground', name: 'Done' }
} as const

export type JobStatus = keyof typeof statuses

/** Says where a visit stands. Always an icon and a word, never color alone. */
export function Status({ className, status }: { className?: string; status: JobStatus }) {
	const { icon: Icon, look, name } = statuses[status]
	return (
		<span
			className={cn(
				'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold whitespace-nowrap',
				look,
				className
			)}
		>
			<Icon aria-hidden className="size-3.5" strokeWidth={2.4} />
			{name}
		</span>
	)
}
