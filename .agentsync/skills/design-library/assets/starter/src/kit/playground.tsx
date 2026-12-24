import type { StoryFactoryOptions } from '@fumadocs/story/vite/client'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
import { useState, type ComponentType } from 'react'

type PanelProps = Parameters<NonNullable<StoryFactoryOptions['WithControl']>>[0]
type TypeNode = PanelProps['presets'][number]['controls']
type Field = { kind: 'flag' | 'text'; name: string } | { kind: 'choice'; name: string; options: string[] }

/** The controls come from the component's own TypeScript props, so a new variant shows up here by itself. */
function toFields(node: TypeNode): Field[] {
	const root = node.type === 'intersection' ? node.intersection : node
	if (root.type !== 'object') return []
	return root.properties.flatMap(({ name, type }): Field[] => {
		const parts =
			type.type === 'union'
				? type.types
				: type.type === 'enum'
					? type.members.map((member) => ({ type: 'literal', value: member.value }))
					: [type]
		const options = parts.flatMap((part) =>
			part.type === 'literal' && 'value' in part && typeof part.value === 'string' ? [part.value] : []
		)
		if (options.length > 1) return [{ kind: 'choice', name, options }]
		if (
			parts.some(
				(part) =>
					part.type === 'boolean' ||
					(part.type === 'literal' && 'value' in part && typeof part.value === 'boolean')
			)
		)
			return [{ kind: 'flag', name }]
		if (parts.some((part) => part.type === 'string')) return [{ kind: 'text', name }]
		return []
	})
}

function toCode(name: string, args: Record<string, unknown>) {
	const { children, ...rest } = args
	const props = Object.entries(rest).flatMap(([key, value]) => {
		if (value === undefined || value === '' || value === false) return []
		if (value === true) return [key]
		return [typeof value === 'string' ? `${key}="${value}"` : `${key}={${JSON.stringify(value)}}`]
	})
	const open = [name, ...props]
	const tag = open.join(' ').length > 64 ? `${name}\n  ${props.join('\n  ')}\n` : open.join(' ')
	return typeof children === 'string' && children
		? `<${tag}>\n  ${children}\n</${name}>`
		: `<${tag}${tag.endsWith('\n') ? '' : ' '}/>`
}

const label = (name: string) =>
	name === 'children'
		? 'Text'
		: name.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase())

export function Playground({ Component, displayName = 'Component', presets }: PanelProps) {
	const View = Component as ComponentType<Record<string, unknown>>
	const [preset] = presets
	const [args, setArgs] = useState<Record<string, unknown>>(preset?.defaultValues ?? {})
	const set = (name: string, value: unknown) => setArgs((now) => ({ ...now, [name]: value }))
	return (
		<div className="play not-prose">
			<div className="product play-stage">
				<View {...args} />
			</div>
			<div className="play-controls">
				{preset
					? toFields(preset.controls).map((field) =>
							field.kind === 'choice' ? (
								<fieldset className="pick" key={field.name}>
									<legend>{label(field.name)}</legend>
									<div>
										{field.options.map((option) => (
											<button
												aria-pressed={args[field.name] === option}
												key={option}
												onClick={() => set(field.name, option)}
												type="button"
											>
												{label(option)}
											</button>
										))}
									</div>
								</fieldset>
							) : field.kind === 'text' ? (
								<label className="text-field" key={field.name}>
									{label(field.name)}
									<input
										onChange={(event) => set(field.name, event.target.value)}
										value={typeof args[field.name] === 'string' ? (args[field.name] as string) : ''}
									/>
								</label>
							) : (
								<label className="flag" key={field.name}>
									<input
										checked={Boolean(args[field.name])}
										onChange={(event) => set(field.name, event.target.checked)}
										type="checkbox"
									/>{' '}
									{label(field.name)}
								</label>
							)
						)
					: null}
			</div>
			<div className="play-code">
				<DynamicCodeBlock code={toCode(displayName, args)} lang="tsx" />
			</div>
		</div>
	)
}
