import { createFileRoute } from '@tanstack/react-router'

import { contentLlms } from '@/lib/content'

import { serveMarkdown } from '@/lib/markdown'

export const Route = createFileRoute('/{$}.md')({
	server: { handlers: { GET: ({ request }) => serveMarkdown(contentLlms, request) } }
})
