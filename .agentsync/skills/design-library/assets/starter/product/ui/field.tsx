import { Field as BaseField } from '@base-ui/react/field'
import type { ReactNode } from 'react'

import { cn } from './cn'

export type FieldProps = Omit<BaseField.Control.Props, 'className'> & {
	className?: string
	error?: string
	help?: string
	label: string
	/** Shown inside the box, such as a currency sign. */
	prefix?: ReactNode
}

/** One labeled text box, with help or an error under it. */
export function Field({ className, error, help, label, prefix, ...props }: FieldProps) {
	return (
		<BaseField.Root className={cn('grid gap-1.5', className)} invalid={Boolean(error)}>
			<BaseField.Label className="text-sm font-semibold">{label}</BaseField.Label>
			<span className="relative flex items-center">
				{prefix ? <span className="absolute left-3.5 text-muted-foreground">{prefix}</span> : null}
				<BaseField.Control
					className={cn(
						'h-11 w-full rounded-(--radius) bg-card px-3.5 text-base inset-ring-1 inset-ring-input outline-none placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:opacity-50 data-invalid:inset-ring-2 data-invalid:inset-ring-danger',
						prefix ? 'pl-8' : ''
					)}
					{...props}
				/>
			</span>
			{error ? (
				<BaseField.Error className="text-sm font-medium text-danger" match>
					{error}
				</BaseField.Error>
			) : help ? (
				<BaseField.Description className="text-sm text-muted-foreground">{help}</BaseField.Description>
			) : null}
		</BaseField.Root>
	)
}
