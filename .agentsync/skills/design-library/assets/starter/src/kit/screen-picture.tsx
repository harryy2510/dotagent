import { screens, type ScreenName } from '@product/screens'

export const sizes = {
	desktop: { h: 900, w: 1440 },
	phone: { h: 844, w: 390 },
	tablet: { h: 1112, w: 834 }
} as const
export type Size = keyof typeof sizes

/** A product screen drawn small. It is the real screen, so it can never fall behind the product. */
export function ScreenPicture({ name, size = screens[name].sizes[0] }: { name: ScreenName; size?: Size }) {
	const { title, View } = screens[name]
	const { h, w } = sizes[size]
	return (
		<span
			aria-label={title}
			className="picture"
			data-size={size}
			role="img"
			style={{ '--h': h, '--w': w } as React.CSSProperties}
		>
			<span className="product" inert>
				<View />
			</span>
		</span>
	)
}
