import { CheckIcon, PhoneIcon, StarIcon } from 'lucide-react'

import { Avatar } from '../ui/avatar'
import { Button } from '../ui/button'
import { cn } from '../ui/cn'
import { Logo } from '../ui/logo'

const blocks = [
	[136, 118, 98, 74],
	[268, 118, 104, 74],
	[408, 118, 112, 36],
	[136, 230, 52, 56],
	[198, 262, 36, 118],
	[268, 230, 104, 58],
	[408, 230, 112, 58],
	[268, 322, 60, 60],
	[340, 336, 180, 46],
	[562, 118, 100, 74],
	[562, 230, 100, 58],
	[562, 322, 42, 60],
	[698, 118, 120, 74],
	[698, 230, 90, 58],
	[-20, 230, 122, 152],
	[268, 420, 104, 40],
	[136, 420, 98, 30]
]

function Map() {
	return (
		<svg
			aria-label="Maria is about two miles away"
			className="size-full"
			preserveAspectRatio="xMidYMid slice"
			role="img"
			viewBox="0 0 800 600"
		>
			<rect fill="var(--muted)" height="600" width="800" />
			<g transform="rotate(-5 400 300)">
				<path d="M560-80h360v180H560Z" fill="var(--done)" />
				<g fill="var(--border)" opacity=".55">
					{blocks.map(([x, y, width, height]) => (
						<rect height={height} key={`${x}-${y}`} rx="5" width={width} x={x} y={y} />
					))}
				</g>
				<path d="M-80 520C80 470 210 560 380 520S650 420 900 455V760H-80Z" fill="var(--scheduled)" />
				<g fill="none" stroke="var(--card)">
					<path d="M-80 210H900M-80 400H900M250-80V800M540-80V800" strokeWidth="19" />
					<path d="M-80 100H900M118 100V400M390 100V400M680 100V400M250 305H900" strokeWidth="9" />
				</g>
				<g fill="none" strokeLinejoin="round" strokeWidth="8">
					<path d="M60 400H250V292" opacity=".3" stroke="var(--ink)" strokeLinecap="round" />
					<path d="M250 292V210H540V305H680" stroke="var(--ink)" strokeLinecap="round" />
				</g>
			</g>
			<g transform="translate(676 280)">
				<circle fill="var(--ink)" r="17" />
				<circle fill="var(--card)" r="6.5" />
			</g>
			<g transform="translate(250 305)">
				<circle fill="var(--primary)" opacity=".35" r="44" />
				<circle fill="var(--primary)" r="26" stroke="var(--night)" strokeWidth="5" />
				<path
					d="M-13 7v-11H3v11M3-1h6l4 5v3H3"
					fill="none"
					stroke="var(--primary-foreground)"
					strokeLinejoin="round"
					strokeWidth="3"
				/>
				<circle cx="-7" cy="8" fill="var(--primary-foreground)" r="3.4" />
				<circle cx="8" cy="8" fill="var(--primary-foreground)" r="3.4" />
			</g>
		</svg>
	)
}

const stages = ['Booked', 'On the way', 'Working', 'Done']

/** The page a customer opens from a text message. No account, no app. */
export function TrackingScreen() {
	return (
		<div className="@container h-full overflow-y-auto bg-background text-foreground">
			<div className="flex min-h-full flex-col @3xl:grid @3xl:h-full @3xl:grid-cols-[minmax(380px,2fr)_3fr]">
				<div className="order-2 flex flex-col px-6 pt-6 pb-8 @3xl:order-1 @3xl:overflow-y-auto @3xl:px-12 @3xl:py-10">
					<Logo className="hidden text-[21px] @3xl:inline-flex" />
					<h1 className="text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance @3xl:mt-14 @3xl:text-[50px]">
						Maria arrives in 12 minutes
					</h1>
					<p className="mt-3 text-[17px] text-muted-foreground">For the heating repair at 8 Mill Street.</p>
					<ol className="mt-7 grid grid-cols-4 gap-1.5">
						{stages.map((stage, index) => (
							<li
								aria-current={index === 1 ? 'step' : undefined}
								className="text-[13px] font-semibold text-muted-foreground aria-[current]:text-foreground"
								key={stage}
							>
								<span
									className={cn(
										'mb-2 block h-2 rounded-full',
										index === 0 ? 'bg-ink' : index === 1 ? 'bg-primary' : 'bg-border'
									)}
								/>
								<span className="flex items-center gap-1">
									{index === 0 ? <CheckIcon aria-label="Finished" size={13} strokeWidth={3} /> : null}
									{stage}
								</span>
							</li>
						))}
					</ol>
					<div className="mt-7 flex items-center gap-4 rounded-xl bg-card p-4">
						<Avatar className="size-14 text-lg" name="Maria Santos" />
						<div className="min-w-0 flex-1">
							<p className="text-lg leading-tight font-bold">Maria Santos</p>
							<p className="mt-0.5 flex items-center gap-1.5 text-[15px] text-muted-foreground">
								<StarIcon aria-hidden className="fill-primary text-primary" size={16} /> 4.9 from 187 visits
							</p>
						</div>
						<Button aria-label="Call Maria" variant="ink">
							<PhoneIcon />
						</Button>
					</div>
					<dl className="mt-5 grid grid-cols-2 gap-4 text-[15px]">
						<div>
							<dt className="text-sm text-muted-foreground">Visit</dt>
							<dd className="font-semibold">10:00 AM to 12:00 PM</dd>
						</div>
						<div>
							<dt className="text-sm text-muted-foreground">Price for the visit</dt>
							<dd className="font-semibold">$120.00</dd>
						</div>
					</dl>
					<div className="mt-auto grid grid-cols-2 gap-2.5 pt-6 @3xl:mt-0">
						<Button variant="secondary">Change time</Button>
						<Button variant="secondary">Add a note</Button>
					</div>
				</div>
				<div className="relative order-1 h-72 shrink-0 @3xl:order-2 @3xl:h-full">
					<Map />
				</div>
			</div>
		</div>
	)
}
