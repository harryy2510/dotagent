import { Logo, Mark } from '../ui/logo'

export function Logos() {
	return (
		<div className="logos not-prose">
			<div className="product logos-main">
				<Logo className="text-[64px]" />
			</div>
			<div style={{ background: '#ffc629', color: '#1c1a14' }}>
				<Logo className="text-[34px]" />
			</div>
			<div style={{ background: '#1c1a14', color: '#ffffff' }}>
				<Logo className="text-[34px]" />
			</div>
			<div className="product logos-sizes">
				{['size-16', 'size-10', 'size-7', 'size-5'].map((size) => (
					<Mark className={size} key={size} />
				))}
			</div>
		</div>
	)
}
