import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { CheckIcon } from 'lucide-react'

import { cn } from './cn'

const focus = 'outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring'

export type CheckboxProps = Omit<BaseCheckbox.Root.Props, 'className'> & {
	className?: string
	label: string
	note?: string
}

/** One thing to tick. The whole row is the target. */
export function Checkbox({ className, label, note, ...props }: CheckboxProps) {
	return (
		<label
			className={cn(
				'flex min-h-11 cursor-pointer items-center gap-3 text-[15px] font-medium has-data-disabled:cursor-default has-data-disabled:opacity-50',
				className
			)}
		>
			<BaseCheckbox.Root
				className={cn(
					'grid size-6 shrink-0 place-items-center rounded-md bg-card inset-ring-2 inset-ring-input data-checked:bg-ink data-checked:text-ink-foreground data-checked:inset-ring-ink',
					focus
				)}
				{...props}
			>
				<BaseCheckbox.Indicator>
					<CheckIcon aria-hidden className="size-4" strokeWidth={3} />
				</BaseCheckbox.Indicator>
			</BaseCheckbox.Root>
			<span className="grid">
				{label}
				{note ? <span className="text-sm font-normal text-muted-foreground">{note}</span> : null}
			</span>
		</label>
	)
}

export type SwitchProps = Omit<BaseSwitch.Root.Props, 'className'> & { className?: string; label: string }

/** Turns one setting on or off, right away. */
export function Switch({ className, label, ...props }: SwitchProps) {
	return (
		<label
			className={cn(
				'flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[15px] font-medium',
				className
			)}
		>
			{label}
			<BaseSwitch.Root
				className={cn(
					'flex h-7 w-12 shrink-0 rounded-full bg-input p-1 transition-colors data-checked:bg-ink',
					focus
				)}
				{...props}
			>
				<BaseSwitch.Thumb className="size-5 rounded-full bg-card transition-transform data-checked:translate-x-5" />
			</BaseSwitch.Root>
		</label>
	)
}

export type SegmentedProps<T extends string> = {
	className?: string
	label: string
	onChange: (value: T) => void
	options: readonly T[]
	value: T
}

/** Picks one of a few views. */
export function Segmented<T extends string>({
	className,
	label,
	onChange,
	options,
	value
}: SegmentedProps<T>) {
	return (
		<ToggleGroup
			aria-label={label}
			className={cn('inline-flex rounded-(--radius) bg-muted p-1', className)}
			onValueChange={(next) => {
				const picked = options.find((option) => option === next[0])
				if (picked) onChange(picked)
			}}
			value={[value]}
		>
			{options.map((option) => (
				<Toggle
					className={cn(
						'h-9 flex-1 cursor-pointer rounded-[7px] px-3.5 text-sm font-semibold whitespace-nowrap text-muted-foreground data-pressed:bg-raised data-pressed:text-foreground data-pressed:shadow-sm',
						focus
					)}
					key={option}
					value={option}
				>
					{option}
				</Toggle>
			))}
		</ToggleGroup>
	)
}
