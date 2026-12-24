import {
	ArrowLeftIcon,
	BatteryMediumIcon,
	CalendarDaysIcon,
	CameraIcon,
	CheckIcon,
	ChevronRightIcon,
	CloudOffIcon,
	MapPinIcon,
	MessageSquareIcon,
	NavigationIcon,
	PhoneIcon,
	SignalIcon,
	UserIcon
} from 'lucide-react'
import { useState, type PointerEvent, type ReactNode } from 'react'

import { bill, clock, money, steps, visits, type Visit } from '../data'
import { Avatar } from '../ui/avatar'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/choice'
import { cn } from '../ui/cn'
import { Notice } from '../ui/notice'
import { Status } from '../ui/status'

const day = visits.filter((visit) => visit.technician === 'Maria Santos')

function NoSignal() {
	return (
		<svg
			aria-hidden
			className="size-4.5"
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="2"
			viewBox="0 0 24 24"
		>
			<path d="M4 20v-3M9 20v-6M14 20V11M19 20V7" opacity=".32" />
			<path d="M4 5l16 16" />
		</svg>
	)
}

function Phone({
	children,
	offline = false,
	time = '10:24'
}: {
	children: ReactNode
	offline?: boolean
	time?: string
}) {
	return (
		<div className="flex h-full min-h-0 flex-col bg-background text-foreground">
			<div
				aria-hidden
				className="flex h-11 shrink-0 items-center justify-between px-7 pt-1.5 text-[15px] font-semibold"
			>
				{time}
				<span className="flex items-center gap-1.5">
					{offline ? <NoSignal /> : <SignalIcon className="size-4.5" />}
					<BatteryMediumIcon className="size-5.5" />
				</span>
			</div>
			{children}
		</div>
	)
}

function Bar({ children, onBack }: { children: ReactNode; onBack?: () => void }) {
	return (
		<header className="flex min-h-13 shrink-0 items-center gap-1 px-3">
			<button
				aria-label="Back"
				className="grid size-11 cursor-pointer place-items-center rounded-(--radius) hover:bg-muted"
				onClick={onBack}
				type="button"
			>
				<ArrowLeftIcon size={22} />
			</button>
			<h1 className="text-lg font-bold">{children}</h1>
		</header>
	)
}

const places = [
	{ icon: CalendarDaysIcon, name: 'Today' },
	{ icon: MapPinIcon, name: 'Map' },
	{ icon: MessageSquareIcon, name: 'Messages' },
	{ icon: UserIcon, name: 'Me' }
]

function Tabs() {
	return (
		<nav
			aria-label="Main"
			className="grid shrink-0 grid-cols-4 border-t border-border bg-card px-2 pt-1.5 pb-6"
		>
			{places.map(({ icon: Icon, name }, index) => (
				<span
					aria-current={index === 0 ? 'page' : undefined}
					className="grid justify-items-center gap-0.5 py-1 text-[13px] font-semibold text-muted-foreground aria-[current]:text-foreground"
					key={name}
				>
					<span
						className={cn(
							'grid h-7 w-14 place-items-center rounded-full',
							index === 0 && 'bg-ink text-ink-foreground'
						)}
					>
						<Icon size={19} />
					</span>
					{name}
				</span>
			))}
		</nav>
	)
}

function Stop({ last, onOpen, visit }: { last: boolean; onOpen?: () => void; visit: Visit }) {
	const now = visit.status === 'working'
	return (
		<li className="grid grid-cols-[62px_18px_minmax(0,1fr)] gap-x-2">
			<span className="pt-4 text-right text-[13px] font-semibold whitespace-nowrap text-muted-foreground">
				{clock(visit.start)}
			</span>
			<span aria-hidden className="relative flex justify-center">
				<span className={cn('absolute top-0 w-0.5 bg-input/50', last ? 'h-6' : 'h-full')} />
				<span
					className={cn(
						'relative mt-4.5 size-3.5 rounded-full border-[3px] border-background',
						now ? 'bg-primary ring-3 ring-ink' : visit.status === 'done' ? 'bg-ink' : 'bg-input'
					)}
				/>
			</span>
			<button
				className={cn(
					'mb-2.5 cursor-pointer rounded-xl p-3.5 text-left',
					now ? 'bg-primary text-primary-foreground' : 'bg-card',
					visit.status === 'done' && 'bg-transparent py-3'
				)}
				onClick={onOpen}
				type="button"
			>
				<span className="flex items-start justify-between gap-2">
					<span
						className={cn(
							'text-[17px] leading-tight font-bold',
							visit.status === 'done' && 'text-muted-foreground'
						)}
					>
						{visit.job}
					</span>
					{visit.status === 'done' ? (
						<CheckIcon aria-label="Done" className="shrink-0" size={19} strokeWidth={2.6} />
					) : null}
				</span>
				<span className={cn('mt-0.5 block text-sm', now ? '' : 'text-muted-foreground')}>
					{visit.customer}, {visit.address}
				</span>
				{now ? (
					<span className="mt-3 flex items-center justify-between border-t border-primary-foreground/20 pt-2.5 text-sm font-bold">
						Continue this job <ChevronRightIcon size={18} />
					</span>
				) : null}
			</button>
		</li>
	)
}

export function TodayScreen({ offline = false, onOpen }: { offline?: boolean; onOpen?: () => void }) {
	return (
		<Phone offline={offline}>
			<div className="min-h-0 flex-1 overflow-y-auto px-5 pt-3">
				<div className="flex items-center justify-between">
					<div>
						<p className="text-sm font-semibold text-muted-foreground">Tuesday, March 3</p>
						<h1 className="text-[30px] leading-tight font-extrabold tracking-[-0.025em]">
							Four visits today
						</h1>
					</div>
					<Avatar className="size-11" name="Maria Santos" />
				</div>
				{offline ? (
					<Notice className="mt-4" kind="offline" title="No signal">
						Keep working. 3 changes will send later.
					</Notice>
				) : null}
				<ol className="mt-5 -ml-2">
					{day.map((visit, index) => (
						<Stop key={visit.id} last={index === day.length - 1} onOpen={onOpen} visit={visit} />
					))}
				</ol>
			</div>
			<Tabs />
		</Phone>
	)
}

export function JobScreen({
	offline = false,
	onBack,
	onDone
}: {
	offline?: boolean
	onBack?: () => void
	onDone?: () => void
}) {
	const [done, setDone] = useState(() => new Set(steps.slice(0, 2)))
	const visit = day[1]
	if (!visit) return null
	return (
		<Phone offline={offline}>
			<Bar onBack={onBack}>{visit.job}</Bar>
			<div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
				{offline ? (
					<p className="mb-3 flex items-center gap-2 text-sm font-semibold">
						<CloudOffIcon size={17} /> No signal. Saved on this phone.
					</p>
				) : null}
				<section className="rounded-xl bg-card p-4">
					<div className="flex items-center justify-between gap-3">
						<h2 className="text-lg font-bold">{visit.customer}</h2>
						<Status status="working" />
					</div>
					<p className="mt-0.5 text-[15px] text-muted-foreground">
						{visit.address}, until {clock(visit.end)}
					</p>
					<p className="mt-3 rounded-lg bg-muted px-3 py-2.5 text-[15px]">{visit.note}</p>
					<div className="mt-3 grid grid-cols-2 gap-2.5">
						<Button variant="secondary">
							<PhoneIcon /> Call
						</Button>
						<Button variant="secondary">
							<NavigationIcon /> Directions
						</Button>
					</div>
				</section>
				<section className="mt-6">
					<div className="flex items-baseline justify-between">
						<h2 className="text-lg font-bold">Checklist</h2>
						<span className="text-sm font-semibold text-muted-foreground tabular-nums">
							{done.size} of {steps.length}
						</span>
					</div>
					<ul className="mt-1.5 divide-y divide-border">
						{steps.map((step) => (
							<li key={step}>
								<Checkbox
									checked={done.has(step)}
									label={step}
									onCheckedChange={(on) =>
										setDone((now) => {
											const next = new Set(now)
											if (on) next.add(step)
											else next.delete(step)
											return next
										})
									}
								/>
							</li>
						))}
					</ul>
				</section>
			</div>
			<footer className="grid shrink-0 grid-cols-[auto_1fr] gap-2.5 border-t border-border bg-card px-5 pt-3 pb-7">
				<Button aria-label="Take a photo" size="large" variant="secondary">
					<CameraIcon />
				</Button>
				<Button onClick={onDone} size="large">
					Finish and get paid
				</Button>
			</footer>
		</Phone>
	)
}

const signature =
	'M28 74c10-34 24-52 31-46 8 7-14 48-9 52 6 4 18-30 27-30 8 0-4 27 4 28 9 1 14-26 24-26 9 0-5 24 5 25 12 1 18-40 29-42 9-1-9 38 2 41 11 2 19-24 30-25 10 0 0 20 12 21 16 1 26-14 46-19'

export function SignScreen({
	offline = false,
	onBack,
	signed = false
}: {
	offline?: boolean
	onBack?: () => void
	signed?: boolean
}) {
	const [finished, setFinished] = useState(false)
	const [strokes, setStrokes] = useState<string[]>(signed ? [signature] : [])
	const [drawing, setDrawing] = useState(false)
	const total = bill.reduce((sum, line) => sum + line.cents, 0)
	const point = (event: PointerEvent<SVGSVGElement>) => {
		const box = event.currentTarget.getBoundingClientRect()
		return `${Math.round(((event.clientX - box.left) / box.width) * 310)} ${Math.round(((event.clientY - box.top) / box.height) * 110)}`
	}
	return (
		<Phone offline={offline} time="11:36">
			<Bar onBack={onBack}>Review with Daniel</Bar>
			<div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
				<dl className="divide-y divide-border">
					{bill.map((line) => (
						<div className="flex justify-between gap-4 py-2.5 text-[15px]" key={line.name}>
							<dt>{line.name}</dt>
							<dd className="tabular-nums">{money(line.cents)}</dd>
						</div>
					))}
					<div className="flex items-baseline justify-between gap-4 pt-3.5">
						<dt className="text-lg font-bold">Total</dt>
						<dd className="text-[32px] leading-none font-extrabold tracking-[-0.03em] tabular-nums">
							{money(total)}
						</dd>
					</div>
				</dl>
				<div className="mt-7 flex items-center justify-between">
					<h2 className="text-lg font-bold">Signature</h2>
					<Button disabled={!strokes.length} onClick={() => setStrokes([])} variant="quiet">
						Clear
					</Button>
				</div>
				<div className="relative mt-1.5 rounded-xl bg-card inset-ring-1 inset-ring-input">
					<svg
						aria-label="Sign here"
						className="block h-34 w-full cursor-crosshair touch-none"
						onPointerDown={(event) => {
							event.currentTarget.setPointerCapture(event.pointerId)
							setDrawing(true)
							const at = point(event)
							setStrokes((now) => [...now, `M${at}`])
						}}
						onPointerMove={(event) => {
							if (!drawing) return
							const at = point(event)
							setStrokes((now) => [...now.slice(0, -1), `${now.at(-1)} L${at}`])
						}}
						onPointerUp={() => setDrawing(false)}
						preserveAspectRatio="none"
						role="img"
						viewBox="0 0 310 110"
					>
						<line stroke="var(--border)" strokeWidth="1.5" x1="20" x2="290" y1="88" y2="88" />
						{strokes.map((stroke, index) => (
							<path
								d={stroke}
								fill="none"
								key={index}
								stroke="var(--foreground)"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2.6"
							/>
						))}
					</svg>
					{strokes.length ? null : (
						<p className="pointer-events-none absolute inset-0 grid place-items-center text-[15px] text-muted-foreground">
							Daniel signs here
						</p>
					)}
				</div>
				<p className="mt-3 text-sm text-muted-foreground">
					Signing agrees to the work and the price above.{' '}
					{offline ? 'The card has to wait for signal.' : 'A copy goes to Daniel by email.'}
				</p>
			</div>
			<footer className="shrink-0 border-t border-border bg-card px-5 pt-3 pb-7">
				{finished ? (
					<p className="flex h-13 items-center justify-center gap-2 font-semibold" role="status">
						<CheckIcon size={19} strokeWidth={2.6} />{' '}
						{offline ? 'Signature saved. Take the card later.' : `${money(total)} paid`}
					</p>
				) : (
					<Button
						className="w-full"
						disabled={!strokes.length}
						onClick={() => setFinished(true)}
						size="large"
					>
						{offline ? 'Save signature' : `Take ${money(total)}`}
					</Button>
				)}
			</footer>
		</Phone>
	)
}

function Version({
	children,
	name,
	onPick,
	picked,
	when
}: {
	children: ReactNode
	name: string
	onPick: () => void
	picked: boolean
	when: string
}) {
	return (
		<button
			aria-pressed={picked}
			className="grid w-full cursor-pointer gap-1 rounded-xl bg-card p-4 text-left inset-ring-1 inset-ring-border aria-pressed:inset-ring-3 aria-pressed:inset-ring-ink"
			onClick={onPick}
			type="button"
		>
			<span className="flex items-center justify-between">
				<span className="font-bold">{name}</span>
				<span className="text-sm text-muted-foreground">{when}</span>
			</span>
			<span className="text-[15px]">{children}</span>
		</button>
	)
}

/** Shown when the office and the technician changed the same thing while the phone was offline. */
export function ConflictScreen({ onBack }: { onBack?: () => void }) {
	const [picked, setPicked] = useState<'mine' | 'office'>('mine')
	const [kept, setKept] = useState(false)
	return (
		<Phone time="11:42">
			<Bar onBack={onBack}>Two versions</Bar>
			<div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
				<h2 className="mt-1 text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em]">
					Which finish time is right?
				</h2>
				<p className="mt-2 text-[15px] text-muted-foreground">
					The office changed this visit while your phone had no signal. Everything else has been sent.
				</p>
				<div className="mt-5 grid gap-3">
					<Version name="Yours" onPick={() => setPicked('mine')} picked={picked === 'mine'} when="11:40 AM">
						Finished at 11:35 AM
					</Version>
					<Version
						name="Office"
						onPick={() => setPicked('office')}
						picked={picked === 'office'}
						when="11:20 AM"
					>
						Extended to 12:30 PM
					</Version>
				</div>
				<ul className="mt-7 grid gap-3 text-[15px]">
					{['5 checklist steps', '2 photos', 'Signature'].map((item) => (
						<li className="flex items-center gap-3" key={item}>
							<span className="grid size-6 place-items-center rounded-full bg-done text-done-foreground">
								<CheckIcon size={15} strokeWidth={3} />
							</span>
							{item} sent
						</li>
					))}
				</ul>
			</div>
			<footer className="shrink-0 border-t border-border bg-card px-5 pt-3 pb-7">
				{kept ? (
					<p className="flex h-13 items-center justify-center gap-2 font-semibold" role="status">
						<CheckIcon size={19} strokeWidth={2.6} /> {picked === 'mine' ? '11:35 AM' : '12:30 PM'} sent to
						the office
					</p>
				) : (
					<Button className="w-full" onClick={() => setKept(true)} size="large">
						{picked === 'mine' ? 'Keep 11:35 AM' : 'Use 12:30 PM'}
					</Button>
				)}
			</footer>
		</Phone>
	)
}

/** The phone app with its screens joined up. */
export function PhoneApp({ offline = false }: { offline?: boolean }) {
	const [at, setAt] = useState<'job' | 'sign' | 'today'>('today')
	if (at === 'job')
		return <JobScreen offline={offline} onBack={() => setAt('today')} onDone={() => setAt('sign')} />
	if (at === 'sign') return <SignScreen offline={offline} onBack={() => setAt('job')} />
	return <TodayScreen offline={offline} onOpen={() => setAt('job')} />
}
