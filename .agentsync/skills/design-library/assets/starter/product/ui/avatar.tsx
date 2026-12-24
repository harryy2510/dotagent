import { cn } from './cn'

const looks = [
	'bg-[#2f5d50] text-white',
	'bg-[#8a3b1e] text-white',
	'bg-[#344a86] text-white',
	'bg-[#6a3a72] text-white',
	'bg-[#6b5a13] text-white'
]

/** A person, shown by their initials. The same name always gets the same color. */
export function Avatar({ className, name }: { className?: string; name: string }) {
	const initials = name
		.split(' ')
		.map((part) => part[0])
		.slice(0, 2)
		.join('')
	const look =
		looks[Array.from(name).reduce((sum, letter) => (sum * 33 + letter.charCodeAt(0)) % 997, 0) % looks.length]
	return (
		<span
			aria-label={name}
			className={cn(
				'grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold',
				look,
				className
			)}
			role="img"
		>
			{initials}
		</span>
	)
}
