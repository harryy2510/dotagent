import { colorGroups, corners, downloads, spaces, textOn, typeScale } from '@product/showcase/foundations'
import css from '@product/tokens.css?raw'
import { ArrowDownToLineIcon, CheckIcon, CopyIcon } from 'lucide-react'
import { useState } from 'react'

import { contrast, readTokens } from '@/lib/tokens'
import { useDark } from '@/lib/use-dark'

import { base } from '../../library.config'

const tokens = readTokens(css)

export function Colors({ group }: { group: keyof typeof colorGroups }) {
	const dark = useDark()
	const [copied, setCopied] = useState('')
	const now = dark ? tokens.dark : tokens.light
	return (
		<ul className="colors not-prose">
			{colorGroups[group].map((name) => {
				const value = now[name] ?? ''
				const text = textOn[name] ?? `${name}-foreground`
				const over = now[text]
				return (
					<li className="product" key={name}>
						<button
							aria-label={`Copy ${name}`}
							onClick={() =>
								void navigator.clipboard.writeText(`var(--${name})`).then(() => {
									setCopied(name)
									setTimeout(() => setCopied(''), 1400)
								})
							}
							style={{
								background: `var(--${name})`,
								color: over ? `var(--${text})` : 'transparent'
							}}
							type="button"
						>
							{over ? <span>Aa</span> : null}
							{copied === name ? <CheckIcon aria-hidden size={16} /> : <CopyIcon aria-hidden size={15} />}
						</button>
						<strong>{name}</strong>
						<code>{value}</code>
						<small>{over ? `Text ${contrast(value, over).toFixed(1)} to 1` : ' '}</small>
					</li>
				)
			})}
		</ul>
	)
}

export function TypeScale() {
	return (
		<ul className="type-scale not-prose">
			{typeScale.map((item) => (
				<li key={item.name}>
					<div>
						<strong>{item.name}</strong>
						<span>{item.about}</span>
						<code>{item.size}</code>
					</div>
					<p className={`product ${item.className}`}>{item.text}</p>
				</li>
			))}
		</ul>
	)
}

export function Sizes() {
	return (
		<ul className="sizes not-prose">
			{spaces.map((size) => (
				<li key={size}>
					<i style={{ height: size, width: size }} />
					<code>{size}</code>
				</li>
			))}
		</ul>
	)
}

export function Shapes() {
	return (
		<ul className="shapes not-prose">
			{corners.map((item) => (
				<li className="product" key={item.name}>
					<i style={{ borderRadius: item.radius }} />
					<strong>{item.name}</strong>
					<span>{item.about}</span>
				</li>
			))}
		</ul>
	)
}

export function Downloads() {
	return (
		<ul className="downloads not-prose">
			{downloads.map((file) => (
				<li key={file.name}>
					<a download href={`${base}download/${file.name}`}>
						<ArrowDownToLineIcon aria-hidden size={17} />
						<strong>{file.name}</strong>
						<span>{file.about}</span>
					</a>
				</li>
			))}
		</ul>
	)
}
