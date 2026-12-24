import { createContext, use } from 'react'

import type { Place, Section } from '@/lib/library'

export type Library = { openSearch: () => void; place: Place; recent: string[]; sections: Section[] }

const LibraryContext = createContext<Library | null>(null)
export const LibraryProvider = LibraryContext.Provider

export function useLibrary() {
	const value = use(LibraryContext)
	if (!value) throw new Error('useLibrary needs the library shell around it')
	return value
}
