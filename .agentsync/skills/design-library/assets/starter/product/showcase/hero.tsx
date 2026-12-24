import { ScreenPicture } from '@/kit/screen-picture'
import { To } from '@/shell/to'

/** The picture at the top of the design library: the product itself. */
export function Hero() {
	return (
		<div className="hero">
			<To aria-label="Open the dispatch board" className="hero-board" path="screens/dispatch-board">
				<span className="shot">
					<ScreenPicture name="board-open" />
				</span>
			</To>
			<To aria-label="Open the technician app" className="hero-phone" path="screens/technician-app">
				<span className="shot">
					<ScreenPicture name="today" />
				</span>
			</To>
		</div>
	)
}
