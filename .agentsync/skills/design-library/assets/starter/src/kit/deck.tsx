import {
	ChevronLeftIcon,
	ChevronRightIcon,
	Grid2x2Icon,
	MonitorPlayIcon,
	NotebookTextIcon,
	PrinterIcon,
	XIcon
} from 'lucide-react'
import {
	Children,
	isValidElement,
	useCallback,
	useEffect,
	useRef,
	useState,
	type ReactElement,
	type ReactNode
} from 'react'

import { useLibrary } from '@/shell/context'

type SlideProps = {
	children: ReactNode
	/** Title and Closing: big words beside a screen. Statement: one sentence. Split: words beside a picture. Full: a picture fills the slide. */
	look?: 'closing' | 'full' | 'split' | 'statement' | 'title'
	name: string
	notes: string
}

/** One slide. It is drawn at 1280 by 720 and scaled to fit wherever it is shown. */
export function Slide({ children, look = 'split' }: SlideProps) {
	return (
		<div className="slide-space">
			<div className="product slide" data-look={look}>
				{children}
			</div>
		</div>
	)
}

function toSlides(children: ReactNode) {
	return Children.toArray(children)
		.filter(
			(node): node is ReactElement<SlideProps> => isValidElement<SlideProps>(node) && node.type === Slide
		)
		.map((slide) => {
			if (!slide.props.name || !slide.props.notes)
				throw new Error(`The slide “${slide.props.name}” needs a name and notes`)
			return slide
		})
}

/** Presenting covers the page, so it is a real dialog: the page behind it cannot be reached. */
function Show({
	children,
	className,
	onClose
}: {
	children: ReactNode
	className: string
	onClose: () => void
}) {
	const dialog = useRef<HTMLDialogElement>(null)
	useEffect(() => dialog.current?.showModal(), [])
	return (
		<dialog aria-label="Slide show" className={className} onClose={onClose} ref={dialog}>
			{children}
		</dialog>
	)
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export function Deck({ children }: { children: ReactNode }) {
	const slides = toSlides(children)
	const { place } = useLibrary()
	const [at, setAt] = useState(0)
	const [grid, setGrid] = useState(false)
	const [mode, setMode] = useState<'edit' | 'present' | 'presenter'>('edit')
	const [notes, setNotes] = useState(true)
	const [printing, setPrinting] = useState(false)
	const [seconds, setSeconds] = useState(0)
	const rail = useRef<HTMLOListElement>(null)
	const count = slides.length
	const slide = slides[at]
	const next = slides[at + 1]
	const move = useCallback(
		(by: number) => setAt((now) => Math.min(count - 1, Math.max(0, now + by))),
		[count]
	)
	const leave = useCallback(() => {
		setMode('edit')
		requestAnimationFrame(() => document.querySelector<HTMLElement>('.deck-tools .solid')?.focus())
		if (document.fullscreenElement) void document.exitFullscreen()
	}, [])
	const present = (kind: 'present' | 'presenter') => {
		setSeconds(0)
		setMode(kind)
		if (kind === 'present') void document.documentElement.requestFullscreen().catch(() => undefined)
	}

	useEffect(() => {
		const press = (event: KeyboardEvent) => {
			const { target } = event
			if (event.metaKey || event.ctrlKey || event.altKey) return
			if (
				target instanceof HTMLElement &&
				target.closest('input, [role="dialog"], .menu, dialog:not(.present, .presenter)')
			)
				return
			if (event.key === ' ' && target instanceof HTMLElement && target.closest('button, a')) return
			if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(event.key)) move(1)
			else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) move(-1)
			else if (event.key === 'Home') move(-count)
			else if (event.key === 'End') move(count)
			else return
			event.preventDefault()
		}
		const change = () => {
			if (!document.fullscreenElement) setMode((now) => (now === 'present' ? 'edit' : now))
		}
		addEventListener('keydown', press)
		document.addEventListener('fullscreenchange', change)
		return () => {
			removeEventListener('keydown', press)
			document.removeEventListener('fullscreenchange', change)
		}
	}, [count, leave, move])
	useEffect(() => {
		if (mode === 'edit') return
		const timer = setInterval(() => setSeconds((now) => now + 1), 1000)
		return () => clearInterval(timer)
	}, [mode])
	useEffect(() => {
		if (!printing) return
		const done = () => setPrinting(false)
		addEventListener('afterprint', done)
		// The pictures need a moment to draw before the print window takes its copy.
		const timer = setTimeout(() => print(), 700)
		return () => {
			clearTimeout(timer)
			removeEventListener('afterprint', done)
		}
	}, [printing])
	useEffect(() => {
		rail.current?.querySelector('[data-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
	}, [at])

	if (!slide) return null
	if (mode === 'present')
		return (
			<Show className="present" onClose={leave}>
				<div className="present-slide" key={at}>
					{slide}
				</div>
				<div className="present-bar">
					<button aria-label="Previous slide" className="icon-button" onClick={() => move(-1)} type="button">
						<ChevronLeftIcon size={20} />
					</button>
					<span>
						{at + 1} / {count}
					</span>
					<button aria-label="Next slide" className="icon-button" onClick={() => move(1)} type="button">
						<ChevronRightIcon size={20} />
					</button>
					<button aria-label="End show" className="icon-button" onClick={leave} type="button">
						<XIcon size={18} />
					</button>
				</div>
			</Show>
		)
	if (mode === 'presenter')
		return (
			<Show className="presenter" onClose={leave}>
				<header>
					<strong className="timer">{clock(seconds)}</strong>
					<span>
						Slide {at + 1} of {count}
					</span>
					<button className="plain" onClick={leave} type="button">
						End show
					</button>
				</header>
				<div className="presenter-now">{slide}</div>
				<aside>
					<h2>{next ? `Next: ${next.props.name}` : 'Last slide'}</h2>
					{next}
				</aside>
				<p className="presenter-notes">{slide.props.notes}</p>
				<footer>
					<button className="plain" disabled={at === 0} onClick={() => move(-1)} type="button">
						<ChevronLeftIcon size={18} /> Back
					</button>
					<button className="solid" disabled={!next} onClick={() => move(1)} type="button">
						Next slide <ChevronRightIcon size={18} />
					</button>
				</footer>
			</Show>
		)
	return (
		<>
			{printing ? <div className="print-slides">{slides}</div> : null}
			<div className="deck" data-grid={grid}>
				<header className="deck-bar">
					<h1>{place.entry?.title}</h1>
					<span>{count} slides</span>
					<div className="deck-tools">
						<button aria-pressed={grid} className="plain" onClick={() => setGrid(!grid)} type="button">
							<Grid2x2Icon aria-hidden size={17} /> <span>All slides</span>
						</button>
						<button aria-pressed={notes} className="plain" onClick={() => setNotes(!notes)} type="button">
							<NotebookTextIcon aria-hidden size={17} /> <span>Notes</span>
						</button>
						<button className="plain" onClick={() => setPrinting(true)} type="button">
							<PrinterIcon aria-hidden size={17} /> <span>PDF</span>
						</button>
						<button className="plain wide-only" onClick={() => present('presenter')} type="button">
							Presenter view
						</button>
						<button className="solid" onClick={() => present('present')} type="button">
							<MonitorPlayIcon aria-hidden size={17} /> Present
						</button>
					</div>
				</header>
				<ol className="rail" ref={rail}>
					{slides.map((item, index) => (
						<li data-current={index === at || undefined} key={item.props.name}>
							<b>{index + 1}</b>
							<span className="thumb" inert>
								{item}
							</span>
							<button
								aria-current={index === at}
								aria-label={`Slide ${index + 1}, ${item.props.name}`}
								onClick={() => {
									setAt(index)
									setGrid(false)
								}}
								type="button"
							>
								{item.props.name}
							</button>
						</li>
					))}
				</ol>
				{grid ? null : (
					<div className="deck-main">
						<div className="deck-stage">
							<div className="deck-paper">{slide}</div>
						</div>
						<div className="deck-foot">
							<button
								aria-label="Previous slide"
								className="icon-button"
								disabled={at === 0}
								onClick={() => move(-1)}
								type="button"
							>
								<ChevronLeftIcon size={18} />
							</button>
							<span>
								{at + 1} of {count}
							</span>
							<button
								aria-label="Next slide"
								className="icon-button"
								disabled={!next}
								onClick={() => move(1)}
								type="button"
							>
								<ChevronRightIcon size={18} />
							</button>
						</div>
						{notes ? (
							<div className="notes">
								<h2>Speaker notes</h2>
								<p>{slide.props.notes}</p>
							</div>
						) : null}
					</div>
				)}
			</div>
		</>
	)
}

/** Pictures for slides. They show the real screens and diagrams, without any controls. */
export function Phones({ children }: { children: ReactNode }) {
	return <div className="slide-phones">{children}</div>
}
