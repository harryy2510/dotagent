import { demos, KitchenSink, Logos, ui } from '@product/showcase'
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion'
import { File, Files, Folder } from 'fumadocs-ui/components/files'
import { Step, Steps } from 'fumadocs-ui/components/steps'
import { Tab, Tabs } from 'fumadocs-ui/components/tabs'
import { TypeTable } from 'fumadocs-ui/components/type-table'
import defaults from 'fumadocs-ui/mdx'

import { Deck, Phones, Slide } from './deck'
import { Screens } from './device'
import { Database, Example, Examples, Fact, Facts, Messages, Shots, Stage, System, UserFlow } from './figures'
import { SlideFlow, SlideScreen, SlideSystem } from './slide-pictures'
import { Colors, Downloads, Shapes, Sizes, TypeScale } from './specimens'

function Demo({ of }: { of: keyof typeof demos }) {
	const { WithControl } = demos[of]
	return <WithControl />
}

/** Everything a page in `content/` can use without importing it. */
export const components = {
	...defaults,
	...ui,
	Accordion,
	Accordions,
	Colors,
	Database,
	Deck,
	Demo,
	Downloads,
	Example,
	Examples,
	Fact,
	Facts,
	File,
	Files,
	Folder,
	KitchenSink,
	Logos,
	Messages,
	Phones,
	Screens,
	Shapes,
	Shots,
	Sizes,
	Slide,
	SlideFlow,
	SlideScreen,
	SlideSystem,
	Stage,
	Step,
	Steps,
	System,
	Tab,
	Tabs,
	TypeScale,
	TypeTable,
	UserFlow
}
