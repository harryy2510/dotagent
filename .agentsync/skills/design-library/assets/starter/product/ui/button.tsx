import { Button as BaseButton } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from './cn'

const button = cva(
	'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-(--radius) font-semibold whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-45 [&_svg]:size-[1.15em] [&_svg]:shrink-0',
	{
		defaultVariants: { size: 'medium', variant: 'primary' },
		variants: {
			size: {
				large: 'h-13 px-6 text-[17px]',
				medium: 'h-11 px-4.5 text-[15px]',
				small: 'h-9 px-3 text-sm'
			},
			variant: {
				danger: 'bg-danger-soft text-danger hover:bg-danger hover:text-card',
				ink: 'bg-ink text-ink-foreground hover:bg-ink/85',
				primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
				quiet: 'text-foreground hover:bg-muted',
				secondary: 'bg-card text-foreground inset-ring-1 inset-ring-input hover:bg-muted'
			}
		}
	}
)

export type ButtonProps = BaseButton.Props & VariantProps<typeof button>

/** Starts an action. */
export function Button({ className, size, variant, ...props }: ButtonProps) {
	return <BaseButton className={cn(button({ size, variant }), className)} {...props} />
}
