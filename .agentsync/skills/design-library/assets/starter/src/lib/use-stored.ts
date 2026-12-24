import { useCallback, useSyncExternalStore } from 'react'

const changed = 'library-stored'

/** A browser that blocks site data throws on every use, and the library works without it. */
function read(key: string) {
	try {
		return localStorage.getItem(key)
	} catch {
		return null
	}
}

function parse<T>(text: string | null, fallback: T): T {
	try {
		return text ? (JSON.parse(text) as T) : fallback
	} catch {
		return fallback
	}
}

export const readStored = <T>(key: string, fallback: T) => parse(read(key), fallback)

function listen(update: () => void) {
	addEventListener(changed, update)
	addEventListener('storage', update)
	return () => {
		removeEventListener(changed, update)
		removeEventListener('storage', update)
	}
}

/** A small value kept in this browser. The page is drawn with `fallback` first, then with the saved value. */
export function useStored<T>(key: string, fallback: T) {
	const text = useSyncExternalStore(
		listen,
		() => read(key),
		() => null
	)
	const save = useCallback(
		(next: T) => {
			try {
				localStorage.setItem(key, JSON.stringify(next))
			} catch {
				return
			}
			dispatchEvent(new Event(changed))
		},
		[key]
	)
	return [parse(text, fallback), save] as const
}
