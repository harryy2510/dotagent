import { createFileRoute, notFound } from '@tanstack/react-router'

import { contentClient } from '@/lib/content'
import { isLibrary, locate } from '@/lib/library'
import { ContentPage } from '@/pages/content-page'
import { LibraryHome } from '@/pages/library-home'
import { NotFound } from '@/pages/not-found'
import { SectionPage } from '@/pages/section-page'

import { company, libraries } from '../../../library.config'

export const Route = createFileRoute('/_library/$')({
	component: Page,
	loader: async ({ params, parentMatchPromise }) => {
		const { loaderData: sections = [] } = await parentMatchPromise
		const { entry, missing, page, path, section } = locate(sections, params._splat ?? '')
		if (missing) throw notFound()
		const shown = page ?? entry
		if (shown) await contentClient.getPage(shown.file)?.preload()
		const title =
			page && page.path !== entry?.path ? `${page.title}, ${entry?.title}` : (entry ?? section)?.title
		return {
			file: shown?.file,
			path,
			summary: shown?.summary ?? section?.about,
			title: title ?? `${libraries.find((item) => item.id === path)?.title} library`
		}
	},
	head: ({ loaderData }) => ({
		meta: loaderData
			? [
					{ title: `${loaderData.title}, ${company}` },
					...(loaderData.summary ? [{ content: loaderData.summary, name: 'description' }] : [])
				]
			: []
	}),
	notFoundComponent: NotFound
})

function Page() {
	const { file, path } = Route.useLoaderData()
	if (file) return <ContentPage file={file} key={file} />
	return isLibrary(path) ? <LibraryHome key={path} /> : <SectionPage key={path} />
}
