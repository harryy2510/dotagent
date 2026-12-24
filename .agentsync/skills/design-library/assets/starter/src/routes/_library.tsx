import { createFileRoute, Outlet } from '@tanstack/react-router'

import { loadLibrary } from '@/lib/load-library'
import { Shell } from '@/shell/shell'

export const Route = createFileRoute('/_library')({
	component: Layout,
	loader: () => loadLibrary(),
	staleTime: Infinity
})

function Layout() {
	return (
		<Shell sections={Route.useLoaderData()}>
			<Outlet />
		</Shell>
	)
}
