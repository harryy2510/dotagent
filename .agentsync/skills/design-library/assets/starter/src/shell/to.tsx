import { Link } from '@tanstack/react-router'
import type { ComponentProps, ReactNode } from 'react'

const exact = { exact: true }

type ToProps = Omit<ComponentProps<'a'>, 'href'> & { children: ReactNode; path: string }

/** A link to a page in this library, by its path without a leading slash. */
export function To({ path, ...props }: ToProps) {
	return path ? (
		<Link activeOptions={exact} params={{ _splat: path }} to="/$" {...props} />
	) : (
		<Link activeOptions={exact} to="/" {...props} />
	)
}
