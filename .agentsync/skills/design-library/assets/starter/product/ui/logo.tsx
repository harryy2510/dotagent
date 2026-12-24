import { cn } from './cn'

/** The A is a roof. Its crossbar is a level, with the bubble in the middle. */
export function Mark({ className }: { className?: string }) {
	return (
		<svg aria-hidden className={cn('size-9', className)} viewBox="0 0 48 48">
			<rect fill="#ffc629" height="48" rx="11" width="48" />
			<path
				d="M10.5 38 24 10.5 37.5 38"
				fill="none"
				stroke="#1c1a14"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="6"
			/>
			<rect fill="#1c1a14" height="9" rx="4.5" width="21" x="13.5" y="25.5" />
			<circle cx="24" cy="30" fill="#ffc629" r="2.7" />
		</svg>
	)
}

export function Logo({ className }: { className?: string }) {
	return (
		<span
			aria-label="Acme"
			className={cn(
				'inline-flex items-center gap-2.5 text-[23px] font-extrabold tracking-[-0.03em]',
				className
			)}
			role="img"
		>
			<Mark className="size-[1.5em]" />
			Acme
		</span>
	)
}
