import { PhoneIcon, PlusIcon, SearchIcon, XIcon } from 'lucide-react'
import { useState } from 'react'

import { clock, technicians, unassigned, visits, week, type Visit } from '../data'
import { Avatar } from '../ui/avatar'
import { Button } from '../ui/button'
import { Segmented } from '../ui/choice'
import { cn } from '../ui/cn'
import { Logo } from '../ui/logo'
import { Status, statuses } from '../ui/status'

const first = 8
const hours = Array.from({ length: 9 }, (_, index) => first + index)
const last = first + hours.length
const now = 10.4
const views = ['Day', 'Week'] as const

const across = (hour: number) => `${((hour - first) / hours.length) * 100}%`

type Pick = { onPick: (id: string) => void; picked: string | null; visits: Visit[] }

function People() {
	return (
		<ul className="grid auto-rows-fr border-r border-border">
			{technicians.map((person) => (
				<li className="flex items-center gap-3 border-b border-border px-4" key={person.name}>
					<Avatar name={person.name} />
					<span className="min-w-0">
						<span className="block truncate text-[15px] leading-tight font-bold">{person.name}</span>
						<span className="text-[13px] text-muted-foreground">{person.trade}</span>
					</span>
				</li>
			))}
		</ul>
	)
}

function Day({ onPick, picked, visits: all }: Pick) {
	return (
		<>
			<div className="relative border-b border-border text-[13px] font-semibold text-muted-foreground">
				{hours.map((hour) => (
					<span className="absolute top-2 pl-2 whitespace-nowrap" key={hour} style={{ left: across(hour) }}>
						{clock(hour).replace(':00', '')}
					</span>
				))}
			</div>
			<People />
			<div className="relative grid auto-rows-fr">
				{hours.map((hour) => (
					<span
						aria-hidden
						className="absolute inset-y-0 w-px bg-border"
						key={hour}
						style={{ left: across(hour) }}
					/>
				))}
				<span aria-hidden className="absolute inset-y-0 w-0.5 bg-danger" style={{ left: across(now) }}>
					<span className="absolute -top-1.5 -left-[5px] size-3 rounded-full bg-danger" />
				</span>
				{technicians.map((person) => (
					<div className="relative border-b border-border" key={person.name}>
						{all
							.filter((item) => item.technician === person.name)
							.map((item) => {
								const { icon: Icon, look, name } = statuses[item.status]
								return (
									<button
										aria-pressed={item.id === picked}
										className={cn(
											'absolute inset-y-2 flex cursor-pointer flex-col items-start overflow-hidden rounded-lg p-2.5 text-left transition-[left] aria-pressed:outline-3 aria-pressed:outline-ink',
											look
										)}
										key={item.id}
										onClick={() => onPick(item.id)}
										style={{
											left: `calc(${across(item.start)} + 3px)`,
											width: `calc(${((item.end - item.start) / hours.length) * 100}% - 6px)`
										}}
										type="button"
									>
										<Icon aria-label={name} className="mb-1.5 size-4 shrink-0" strokeWidth={2.3} />
										<span className="line-clamp-2 text-sm leading-[1.2] font-bold">{item.job}</span>
										<span className="mt-0.5 w-full truncate text-[13px]">{item.customer}</span>
									</button>
								)
							})}
					</div>
				))}
			</div>
		</>
	)
}

function Week({ onPick, picked, visits: all }: Pick) {
	return (
		<>
			<div className="grid grid-cols-5 border-b border-border text-[13px] font-semibold text-muted-foreground">
				{week.map((day) => (
					<span className={cn('px-3 py-2', day.today && 'text-foreground')} key={day.name}>
						{day.name}
					</span>
				))}
			</div>
			<People />
			<div className="grid auto-rows-fr">
				{technicians.map((person) => (
					<div className="grid grid-cols-5 border-b border-border" key={person.name}>
						{week.map((day) => (
							<div
								className={cn(
									'grid content-start gap-1 overflow-hidden border-r border-border p-1.5 last:border-r-0',
									day.today && 'bg-background'
								)}
								key={day.name}
							>
								{day.today
									? all
											.filter((item) => item.technician === person.name)
											.map((item) => (
												<button
													aria-pressed={item.id === picked}
													className={cn(
														'cursor-pointer truncate rounded-md px-2 py-0.5 text-left text-[13px] font-semibold aria-pressed:outline-2 aria-pressed:outline-ink',
														statuses[item.status].look
													)}
													key={item.id}
													onClick={() => onPick(item.id)}
													type="button"
												>
													{item.job}
												</button>
											))
									: day.jobs[person.name]?.map((job) => (
											<span className="truncate rounded-md bg-muted px-2 py-0.5 text-[13px]" key={job}>
												{job}
											</span>
										))}
							</div>
						))}
					</div>
				))}
			</div>
		</>
	)
}

function Selected({
	all,
	onClose,
	onMove,
	visit
}: {
	all: Visit[]
	onClose: () => void
	onMove: (by: number) => void
	visit: Visit
}) {
	const [moving, setMoving] = useState(false)
	const free = (by: number) => {
		const start = visit.start + by
		const end = visit.end + by
		return (
			start >= first &&
			end <= last &&
			all.every(
				(item) =>
					item.id === visit.id ||
					item.technician !== visit.technician ||
					item.end <= start ||
					item.start >= end
			)
		)
	}
	return (
		<aside
			aria-label="Selected visit"
			className="flex shrink-0 flex-col border-t border-border bg-card @5xl:w-78 @5xl:border-t-0 @5xl:border-l"
		>
			<div className="flex items-start justify-between gap-3 px-5 pt-5">
				<div className="flex flex-wrap items-center gap-3 @5xl:block">
					<Status status={visit.status} />
					<h2 className="text-[22px] leading-tight font-extrabold tracking-[-0.02em] @5xl:mt-3">
						{visit.job}
					</h2>
				</div>
				<button
					aria-label="Close"
					className="grid size-9 cursor-pointer place-items-center rounded-(--radius) hover:bg-muted"
					onClick={onClose}
					type="button"
				>
					<XIcon size={18} />
				</button>
			</div>
			<dl className="grid grid-cols-4 gap-4 px-5 py-5 text-[15px] @5xl:grid-cols-1">
				{[
					['Customer', visit.customer],
					['Where', visit.address],
					['When', `${clock(visit.start)} to ${clock(visit.end)}`],
					['Technician', visit.technician]
				].map(([name, value]) => (
					<div key={name}>
						<dt className="text-sm text-muted-foreground">{name}</dt>
						<dd className="font-semibold">{value}</dd>
					</div>
				))}
			</dl>
			<p className="mx-5 mb-5 rounded-lg bg-muted px-3.5 py-3 text-[15px]">{visit.note}</p>
			<div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-border p-5">
				{moving ? (
					<>
						<Button disabled={!free(-0.5)} onClick={() => onMove(-0.5)} variant="secondary">
							30 min earlier
						</Button>
						<Button disabled={!free(0.5)} onClick={() => onMove(0.5)} variant="secondary">
							30 min later
						</Button>
						<Button className="col-span-2" onClick={() => setMoving(false)} variant="ink">
							Keep this time
						</Button>
					</>
				) : (
					<>
						<Button variant="secondary">
							<PhoneIcon /> Call
						</Button>
						<Button onClick={() => setMoving(true)} variant="ink">
							Move visit
						</Button>
					</>
				)}
			</div>
		</aside>
	)
}

/** The screen the office keeps open all day. */
export function BoardScreen({ selected = 'v2' }: { selected?: string | null }) {
	const [all, setAll] = useState(visits)
	const [picked, setPicked] = useState<string | null>(selected)
	const [view, setView] = useState<(typeof views)[number]>('Day')
	const visit = all.find((item) => item.id === picked)
	const View = view === 'Day' ? Day : Week
	return (
		<div className="@container flex h-full min-h-0 flex-col bg-background text-foreground">
			<header className="flex h-16 shrink-0 items-center gap-6 bg-night px-6 text-night-foreground">
				<Logo />
				<nav aria-label="Main" className="mr-auto flex gap-1 text-[15px] font-semibold">
					{['Schedule', 'Customers', 'Invoices', 'Parts'].map((name, index) => (
						<span
							aria-current={index === 0 ? 'page' : undefined}
							className="rounded-(--radius) px-3 py-2 opacity-75 aria-[current]:bg-night-foreground/14 aria-[current]:opacity-100"
							key={name}
						>
							{name}
						</span>
					))}
				</nav>
				<span className="hidden h-10 w-64 items-center gap-2 rounded-(--radius) bg-night-foreground/12 px-3 text-[15px] opacity-85 @5xl:flex">
					<SearchIcon size={17} /> Find a customer
				</span>
				<Button>
					<PlusIcon /> New visit
				</Button>
			</header>
			<div className="flex min-h-0 flex-1 flex-col @5xl:flex-row">
				<aside className="hidden w-62 shrink-0 overflow-y-auto border-r border-border px-5 py-5 @5xl:block">
					<h2 className="font-bold">Waiting for a time</h2>
					<ul className="mt-3 grid gap-2.5">
						{unassigned.map((item) => (
							<li
								className={cn('rounded-xl bg-card p-3.5', item.urgent && 'inset-ring-2 inset-ring-danger')}
								key={item.id}
							>
								<p className="font-bold">{item.job}</p>
								<p className="text-sm text-muted-foreground">
									{item.customer}, {item.trade.toLowerCase()}
								</p>
								<p
									className={cn(
										'mt-2 text-sm font-semibold',
										item.urgent ? 'text-danger' : 'text-muted-foreground'
									)}
								>
									{item.since}
								</p>
							</li>
						))}
					</ul>
				</aside>
				<main className="flex min-h-0 min-w-0 flex-1 flex-col">
					<div className="flex shrink-0 items-center gap-4 px-6 py-4">
						<h1 className="text-[26px] leading-tight font-extrabold tracking-[-0.025em]">
							{view === 'Day' ? 'Tuesday, March 3' : 'March 2 to 6'}
						</h1>
						<Segmented className="ml-auto" label="View" onChange={setView} options={views} value={view} />
					</div>
					<div className="min-h-0 flex-1 overflow-hidden border-t border-border bg-card">
						<div className="grid h-full grid-cols-[172px_minmax(0,1fr)] grid-rows-[36px_minmax(0,1fr)]">
							<span className="border-r border-b border-border" />
							<View onPick={setPicked} picked={picked} visits={all} />
						</div>
					</div>
				</main>
				{visit ? (
					<Selected
						all={all}
						key={visit.id}
						onClose={() => setPicked(null)}
						onMove={(by) =>
							setAll((list) =>
								list.map((item) =>
									item.id === visit.id ? { ...item, end: item.end + by, start: item.start + by } : item
								)
							)
						}
						visit={visit}
					/>
				) : null}
			</div>
		</div>
	)
}
