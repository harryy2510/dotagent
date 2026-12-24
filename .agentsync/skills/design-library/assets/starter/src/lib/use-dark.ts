import { useTheme } from 'fumadocs-ui/provider/base'
import { useSyncExternalStore } from 'react'

const never = () => () => {}

/** Whether the library is dark. The first drawing is always light, because the server cannot know. */
export function useDark() {
	const { resolvedTheme } = useTheme()
	const inBrowser = useSyncExternalStore(
		never,
		() => true,
		() => false
	)
	return inBrowser && resolvedTheme === 'dark'
}
