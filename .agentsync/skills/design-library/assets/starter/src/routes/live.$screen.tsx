import { createFileRoute, notFound } from '@tanstack/react-router'
import { useEffect } from 'react'
import { z } from 'zod'

import { isScreen, screens } from '@product/screens'

/** One product screen on its own page. The device frames show these. */
export const Route = createFileRoute('/live/$screen')({
	component: Live,
	head: ({ params }) => ({
		meta: [
			{ title: isScreen(params.screen) ? screens[params.screen].title : 'Screen' },
			{ content: 'noindex', name: 'robots' }
		]
	}),
	loader: ({ params }) => {
		if (!isScreen(params.screen)) throw notFound()
	},
	validateSearch: z.object({ theme: z.enum(['dark', 'light']).optional().catch(undefined) })
})

function Live() {
	const { screen } = Route.useParams()
	const { theme } = Route.useSearch()
	useEffect(() => {
		if (theme) document.documentElement.style.colorScheme = theme
	}, [theme])
	if (!isScreen(screen)) return null
	const { View } = screens[screen]
	return (
		<div className="product live" data-theme={theme}>
			<View />
		</div>
	)
}
