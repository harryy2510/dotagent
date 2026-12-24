import '@product/fonts'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { RootProvider } from 'fumadocs-ui/provider/tanstack'

import styles from '@/styles/library.css?url'

import { base, company } from '../../library.config'

export const Route = createRootRoute({
	component: Root,
	head: () => ({
		links: [
			{ href: styles, rel: 'stylesheet' },
			{ href: `${base}mark.svg`, rel: 'icon', type: 'image/svg+xml' }
		],
		meta: [
			{ charSet: 'utf-8' },
			{ content: 'width=device-width, initial-scale=1', name: 'viewport' },
			{ title: `${company} library` }
		]
	})
})

function Root() {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body>
				<RootProvider search={{ enabled: false }}>
					<Outlet />
				</RootProvider>
				<Scripts />
			</body>
		</html>
	)
}
