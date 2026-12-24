import '@xyflow/react/dist/style.css'
import {
	Background,
	BackgroundVariant,
	Controls,
	Handle,
	MarkerType,
	Position,
	ReactFlow,
	ReactFlowProvider,
	useReactFlow,
	type Edge,
	type Node,
	type NodeTypes
} from '@xyflow/react'
import { useEffect, useRef, type ReactNode } from 'react'

import { edgeTypes } from './line'

/** React Flow only draws a line between handles. The lines here find their own ends, so one of each is enough. */
export function Handles() {
	return (
		<>
			<Handle position={Position.Top} type="target" />
			<Handle position={Position.Bottom} type="source" />
		</>
	)
}

export const arrow = { color: 'var(--edge)', height: 16, type: MarkerType.ArrowClosed, width: 16 }

type CanvasProps = {
	children?: ReactNode
	edges: Edge[]
	/** Zoom to these parts instead of the whole picture. */
	focus?: string
	nodes: Node[]
	nodeTypes: NodeTypes
	onPick?: (node: Node | null) => void
	/** Drawn on a slide: no controls, no background, always the whole picture. */
	quiet?: boolean
	/** Below this zoom the labels are too small to read, so the picture starts at its first part and people drag. */
	readable: number
	/** Free room above the picture, for buttons. */
	top?: number
}

function Fit({
	focus,
	quiet,
	readable,
	top = 24
}: Pick<CanvasProps, 'focus' | 'quiet' | 'readable' | 'top'>) {
	const { fitView, getZoom, setViewport } = useReactFlow()
	const first = useRef(true)
	useEffect(() => {
		const side = quiet ? 16 : 24
		const fit = async (duration: number) => {
			const padding = focus
				? 0.35
				: ({
						bottom: quiet ? '16px' : '68px',
						left: `${side}px`,
						right: `${side}px`,
						top: `${quiet ? 16 : top}px`
					} as const)
			await fitView({
				duration: focus ? duration : 0,
				maxZoom: 1.15,
				nodes: focus ? [{ id: focus }] : undefined,
				padding
			})
			if (!focus && !quiet && getZoom() < readable) await setViewport({ x: side, y: top, zoom: readable })
		}
		const timer = setTimeout(() => void fit(first.current ? 0 : 450).then(() => (first.current = false)), 40)
		const resize = () => void fit(0)
		addEventListener('resize', resize)
		return () => {
			clearTimeout(timer)
			removeEventListener('resize', resize)
		}
	}, [fitView, focus, getZoom, quiet, readable, setViewport, top])
	return null
}

export function Canvas({
	children,
	edges,
	focus,
	nodes,
	nodeTypes,
	onPick,
	quiet = false,
	readable,
	top
}: CanvasProps) {
	return (
		<ReactFlowProvider>
			<ReactFlow
				aria-label="Diagram"
				// React Flow selects a part on Enter but does not count it as a click.
				onKeyDown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return
					const { target } = event
					const id =
						target instanceof HTMLElement && target.matches('.react-flow__node')
							? target.dataset.id
							: undefined
					const node = nodes.find((item) => item.id === id)
					if (!node) return
					event.preventDefault()
					onPick?.(node)
				}}
				edges={edges}
				edgeTypes={edgeTypes}
				edgesFocusable={false}
				elementsSelectable={!quiet}
				maxZoom={1.8}
				minZoom={0.15}
				nodes={nodes}
				nodesConnectable={false}
				nodesDraggable={false}
				nodesFocusable={!quiet}
				nodeTypes={nodeTypes}
				onNodeClick={(_, node) => onPick?.(node)}
				onPaneClick={() => onPick?.(null)}
				panOnDrag={!quiet}
				preventScrolling={false}
				proOptions={{ hideAttribution: quiet }}
				zoomOnDoubleClick={!quiet}
				zoomOnPinch={!quiet}
				zoomOnScroll={false}
			>
				<Fit focus={focus} quiet={quiet} readable={readable} top={top} />
				{quiet ? null : (
					<>
						<Background color="var(--dots)" gap={26} size={1.6} variant={BackgroundVariant.Dots} />
						<Controls orientation="horizontal" showInteractive={false} />
					</>
				)}
			</ReactFlow>
			{quiet ? null : <p className="drag-hint">Drag to look around</p>}
			{children}
		</ReactFlowProvider>
	)
}
