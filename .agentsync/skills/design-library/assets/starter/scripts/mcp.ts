import { McpServer } from '@modelcontextprotocol/server'
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio'
import { registerSearchTool, registerSourceTools } from 'fumadocs-core/mcp'
import { createFromSource } from 'fumadocs-core/search/server'
import { createMdxPlugin } from 'fumadocs-mdx/bun'

import { company } from '../library.config'

await Bun.plugin(createMdxPlugin())
// Loaded after the plugin, because it imports the pages.
const { contentLlms, source } = await import('../src/lib/content')

/** Lets an agent on this computer list, read and search the library. */
const server = new McpServer({ name: `${company} library`, version: '1.0.0' })
registerSourceTools(server, source, contentLlms)
registerSearchTool(server, createFromSource(source, { language: 'english' }))
await server.connect(new StdioServerTransport())
