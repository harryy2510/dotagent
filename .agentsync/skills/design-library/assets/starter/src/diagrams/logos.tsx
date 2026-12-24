import aurora from '@thesvg/icons/aws-amazon-aurora'
import cloudfront from '@thesvg/icons/aws-amazon-cloudfront'
import cloudwatch from '@thesvg/icons/aws-amazon-cloudwatch'
import eventbridge from '@thesvg/icons/aws-amazon-eventbridge'
import sqs from '@thesvg/icons/aws-amazon-simple-queue-service'
import s3 from '@thesvg/icons/aws-amazon-simple-storage-service'
import fargate from '@thesvg/icons/aws-aws-fargate'
import lambda from '@thesvg/icons/aws-aws-lambda'
import expo from '@thesvg/icons/expo'
import googleMaps from '@thesvg/icons/google-maps'
import postgresql from '@thesvg/icons/postgresql'
import quickbooks from '@thesvg/icons/quickbooks'
import react from '@thesvg/icons/react'
import resend from '@thesvg/icons/resend'
import sentry from '@thesvg/icons/sentry'
import stripe from '@thesvg/icons/stripe'
import twilio from '@thesvg/icons/twilio'
import { BuildingIcon, HouseIcon, SmartphoneIcon, WrenchIcon, type LucideIcon } from 'lucide-react'

/** Real logos from thesvg.org. Add the ones your system uses. */
const logos = {
	aurora: aurora.svg,
	cloudfront: cloudfront.svg,
	cloudwatch: cloudwatch.svg,
	eventbridge: eventbridge.svg,
	expo: expo.svg,
	fargate: fargate.svg,
	googleMaps: googleMaps.svg,
	lambda: lambda.svg,
	postgresql: postgresql.svg,
	quickbooks: quickbooks.svg,
	react: react.svg,
	resend: resend.variants.light ?? resend.svg,
	s3: s3.svg,
	sentry: sentry.svg,
	sqs: sqs.svg,
	stripe: stripe.svg,
	twilio: twilio.svg
}

/** People and places have no logo, so they get a plain icon. */
const icons = {
	home: HouseIcon,
	office: BuildingIcon,
	phone: SmartphoneIcon,
	technician: WrenchIcon
} satisfies Record<string, LucideIcon>

export type LogoName = keyof typeof icons | keyof typeof logos

const isIcon = (name: LogoName): name is keyof typeof icons => name in icons

export function ServiceLogo({ name, size = 56 }: { name: LogoName; size?: number }) {
	if (isIcon(name)) {
		const Icon = icons[name]
		return (
			<span className="logo logo-icon" style={{ height: size, width: size }}>
				<Icon aria-hidden size={size * 0.48} strokeWidth={2} />
			</span>
		)
	}
	const svg = logos[name]
	// AWS draws its icons as full tiles. The others are bare marks that need a white tile behind them.
	const tile = [
		'aurora',
		'cloudfront',
		'cloudwatch',
		'eventbridge',
		'fargate',
		'lambda',
		's3',
		'sqs'
	].includes(name)
	return (
		<span className={tile ? 'logo logo-tile' : 'logo'} style={{ height: size, width: size }}>
			<img alt="" src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
		</span>
	)
}
