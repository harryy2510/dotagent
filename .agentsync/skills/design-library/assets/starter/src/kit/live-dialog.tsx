import { screens, type ScreenName } from '@product/screens'
import { XIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { DeviceFrame } from './device'

/** Opens a screen over the page, to use for real. */
export function LiveDialog({ onClose, screen }: { onClose: () => void; screen: ScreenName | null }) {
	const dialog = useRef<HTMLDialogElement>(null)
	useEffect(() => {
		if (screen) dialog.current?.showModal()
	}, [screen])
	return (
		<dialog
			aria-label="Live screen"
			className="live-dialog"
			data-size={screen ? screens[screen].sizes[0] : undefined}
			onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
			onClose={onClose}
			ref={dialog}
		>
			{screen ? (
				<>
					<header>
						<strong>{screens[screen].title}</strong>
						<button
							aria-label="Close"
							className="icon-button"
							onClick={() => dialog.current?.close()}
							type="button"
						>
							<XIcon size={18} />
						</button>
					</header>
					<DeviceFrame device={screens[screen].sizes[0]} screen={screen} />
				</>
			) : null}
		</dialog>
	)
}
