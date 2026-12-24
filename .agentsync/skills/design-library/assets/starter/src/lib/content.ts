import { pageSchema } from 'fumadocs-core/source/schema'
import { llms, loader } from 'fumadocs-core/source'
import { defineDocs } from 'fumadocs-mdx/macro'
import { z } from 'zod'

import { base } from '../../library.config'
import { layouts, states } from './library'
import { forReading, heading } from './markdown'

const docs = defineDocs({
	dir: 'content',
	docs: {
		schema: pageSchema.extend({
			/** Other words people use when they look for this page. */
			also: z.array(z.string()).default([]),
			/** Up to three screens to show for a proposal, by name. */
			cover: z.array(z.string()).optional(),
			layout: z.enum(layouts).default('reading'),
			/** The path of the page that replaced this one. */
			replacedBy: z.string().optional(),
			state: z.enum(states).optional(),
			/** Questions somebody still has to answer. They show on the home page. */
			waiting: z.array(z.object({ ask: z.string(), page: z.string(), who: z.string() })).default([])
		})
	}
})

export const contentClient = docs.client()

export const source = loader(docs.toFumadocsSource(), { baseUrl: '/' })

export const contentLlms = llms(source, {
	renderUrl: (item) => `${base.slice(0, -1)}${item.url}`,
	renderDescription: (item) => {
		const text = typeof item.description === 'string' ? item.description : ''
		const page = item.type === 'page' ? source.getPages().find((one) => one.url === item.url) : undefined
		return page?.data.replacedBy ? `Replaced by ${page.data.replacedBy}. ${text}` : text
	},
	renderPage: async (page) => `${heading(page.data)}

${forReading(await page.data.getText('processed'))}`
})
