import { isScreen, screens, type ScreenName } from '@product/screens'
import {
	ExternalLinkIcon,
	MonitorIcon,
	MoonIcon,
	RotateCwIcon,
	SmartphoneIcon,
	SunIcon,
	TabletIcon
} from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'

import { useDark } from '@/lib/use-dark'

import { base } from '../../library.config'
import { sizes, type Size } from './screen-picture'

const devices = {
	phone: { icon: SmartphoneIcon, name: 'Phone' },
	tablet: { icon: TabletIcon, name: 'Tablet' },
	desktop: { icon: MonitorIcon, name: 'Desktop' }
} as const
const order = ['phone', 'tablet', 'desktop'] as const

const liveAddress = (screen: ScreenName, theme?: 'dark' | 'light') =>
	`${base}live/${screen}${theme ? `?theme=${theme}` : ''}`

/** The live screen in a frame of the right size, made smaller when there is no room. */
export function DeviceFrame({
	device,
	screen,
	theme,
	turned = false
}: {
	device: Size
	screen: ScreenName
	theme?: 'dark' | 'light'
	turned?: boolean
}) {
	const box = useRef<HTMLDivElement>(null)
	const [scale, setScale] = useState(0)
	const size = sizes[device]
	const edge = device === 'desktop' ? 0 : 24
	const w = (turned ? size.h : size.w) + edge
	const h = (turned ? size.w : size.h) + edge
	useLayoutEffect(() => {
		const element = box.current
		if (!element) return
		const measure = () => setScale(Math.min(1, element.clientWidth / w, element.clientHeight / h))
		measure()
		const observer = new ResizeObserver(measure)
		observer.observe(element)
		return () => observer.disconnect()
	}, [h, w])
	return (
		<div className="device-space" ref={box}>
			{scale ? (
				<div style={{ height: h * scale, width: w * scale }}>
					<div
						className="device"
						data-device={device}
						style={{ height: h, transform: `scale(${scale})`, width: w }}
					>
						<iframe src={liveAddress(screen, theme)} title={screens[screen].title} />
					</div>
				</div>
			) : null}
		</div>
	)
}

/** A page-sized viewer: pick a screen, a device and a theme, and use it for real. */
export function Screens({ of }: { of: string }) {
	const names = of.split(' ').filter(isScreen)
	const dark = useDark()
	const [name, setName] = useState(names[0])
	const [picked, setPicked] = useState<Size | null>(null)
	const [turned, setTurned] = useState(false)
	const [own, setOwn] = useState<'dark' | 'light' | null>(null)
	if (!name) return null
	const theme = own ?? (dark ? 'dark' : 'light')
	const sizesOf: Size[] = screens[name].sizes
	const device = picked ?? screens[name].sizes[0]
	return (
		<div className="stage stage-device">
			<div className="toolbar">
				{names.length > 1 ? (
					<select
						aria-label="Screen"
						className="screen-select"
						onChange={(event) => {
							if (!isScreen(event.target.value)) return
							setName(event.target.value)
							setPicked(null)
						}}
						value={name}
					>
						{names.map((item) => (
							<option key={item} value={item}>
								{screens[item].title}
							</option>
						))}
					</select>
				) : null}
				{names.length > 1 ? (
					<div aria-label="Screen" className="tabs" role="group">
						{names.map((item) => (
							<button
								aria-pressed={item === name}
								key={item}
								onClick={() => {
									setName(item)
									setPicked(null)
								}}
								type="button"
							>
								{screens[item].title}
							</button>
						))}
					</div>
				) : null}
				{sizesOf.length > 1 ? (
					<div aria-label="Device" className="seg" role="group">
						{order
							.filter((item) => sizesOf.includes(item))
							.map((item) => {
								const { icon: Icon, name: title } = devices[item]
								return (
									<button
										aria-pressed={device === item}
										key={item}
										onClick={() => setPicked(item)}
										type="button"
									>
										<Icon aria-hidden size={17} /> <span>{title}</span>
									</button>
								)
							})}
					</div>
				) : null}
				<button
					aria-label="Turn the device"
					className="icon-button"
					disabled={device === 'desktop'}
					onClick={() => setTurned(!turned)}
					type="button"
				>
					<RotateCwIcon size={17} />
				</button>
				<button
					aria-label={theme === 'dark' ? 'Show in light' : 'Show in dark'}
					className="icon-button"
					onClick={() => setOwn(theme === 'dark' ? 'light' : 'dark')}
					type="button"
				>
					{theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
				</button>
				<a
					aria-label="Open in a new tab"
					className="icon-button"
					href={liveAddress(name)}
					rel="noreferrer"
					target="_blank"
				>
					<ExternalLinkIcon size={17} />
				</a>
			</div>
			<DeviceFrame
				device={device}
				key={`${name}-${theme}`}
				screen={name}
				theme={theme}
				turned={turned && device !== 'desktop'}
			/>
		</div>
	)
}
