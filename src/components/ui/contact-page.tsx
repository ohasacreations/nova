import React from 'react';
import { cn } from '@/lib/utils';
import {
	Check,
	Copy,
	LucideIcon,
	Mail,
	MapPin,
	Phone,
	Github as GithubIcon,
	Twitter as TwitterIcon,
	Linkedin as LinkedinIcon,
	Instagram as InstagramIcon,
} from 'lucide-react';
import { Button, ButtonProps } from '@/components/ui/button';

const APP_EMAIL = 'hello@novarobotics.com';
const APP_PHONE = '+1 (415) 555-0198';
const APP_PHONE_2 = '+1 (415) 555-0199';

export function ContactPage() {
	const socialLinks = [
		{
			icon: GithubIcon,
			href: 'https://github.com/novarobotics',
			label: 'GitHub',
		},
		{
			icon: TwitterIcon,
			href: 'https://twitter.com/novarobotics',
			label: 'Twitter',
		},
		{
			icon: LinkedinIcon,
			href: 'https://linkedin.com/company/novarobotics',
			label: 'LinkedIn',
		},
		{
			icon: InstagramIcon,
			href: 'https://instagram.com/novarobotics',
			label: 'Instagram',
		},
	];

	return (
		<div className="w-full">
			<div className="mx-auto h-full max-w-6xl">
				<div className="text-center space-y-4 mb-12">
					<h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
						Contact Us
					</h2>
					<p className="text-neutral-400 max-w-2xl mx-auto md:text-lg">
						Get in touch with the Nova Robotics team.
					</p>
				</div>
				<div className="grid md:grid-cols-3 border border-white/10 rounded-2xl overflow-hidden">
					<Box
						icon={Mail}
						title="Email"
						description="We respond to all inquiries within 24 hours."
					>
						<a
							href={`mailto:${APP_EMAIL}`}
							className="font-mono text-base font-medium tracking-wide hover:underline text-white"
						>
							{APP_EMAIL}
						</a>
						<CopyButton className="size-6 text-white" test={APP_EMAIL} />
					</Box>
					<Box
						icon={MapPin}
						title="Headquarters"
						description="Visit our R&D facility."
					>
						<span className="font-mono text-base font-medium tracking-wide text-white">
							100 Robotics Way, San Francisco, CA 94107
						</span>
					</Box>
					<Box
						icon={Phone}
						title="Phone"
						description="We're available Mon-Fri, 9am-5pm."
						className="border-b-0 md:border-r-0"
					>
						<div className="flex flex-col gap-2">
							<div className="flex items-center gap-x-2">
								<a
									href={`tel:${APP_PHONE}`}
									className="block font-mono text-base font-medium tracking-wide hover:underline text-white"
								>
									{APP_PHONE}
								</a>
								<CopyButton className="size-6 text-white" test={APP_PHONE} />
							</div>
							<div className="flex items-center gap-x-2">
								<a
									href={`tel:${APP_PHONE_2}`}
									className="block font-mono text-base font-medium tracking-wide hover:underline text-white"
								>
									{APP_PHONE_2}
								</a>
								<CopyButton className="size-6 text-white" test={APP_PHONE_2} />
							</div>
						</div>
					</Box>
				</div>
				<div className="relative flex h-full min-h-[320px] items-center justify-center mt-12">
					<div
						className={cn(
							'z--10 absolute inset-0 size-full',
							'bg-[radial-gradient(color-mix(in_oklab,white_30%,transparent)_1px,transparent_1px)]',
							'bg-[size:32px_32px]',
							'[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent)]',
						)}
					/>

					<div className="relative z-10 space-y-6">
						<h2 className="text-center text-3xl font-bold md:text-4xl text-white tracking-tight">
							Find us online
						</h2>
						<div className="flex flex-wrap items-center justify-center gap-4">
							{socialLinks.map((link) => (
								<a
									key={link.label}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="bg-white/5 hover:bg-white/10 text-white flex items-center gap-x-2 rounded-full border border-white/10 px-4 py-2 transition-colors"
								>
									<link.icon className="size-4" />
									<span className="font-mono text-sm font-medium tracking-wide">
										{link.label}
									</span>
								</a>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}


type ContactBox = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	title: string;
	description: string;
};

function Box({
	title,
	description,
	className,
	children,
	...props
}: ContactBox) {
	return (
		<div
			className={cn(
				'flex flex-col justify-between border-b border-white/10 md:border-r md:border-b-0',
				className,
			)}
		>
			<div className="bg-white/5 flex items-center gap-x-3 border-b border-white/10 p-4">
				<props.icon className="text-neutral-400 size-5" strokeWidth={1} />
				<h3 className="text-lg font-medium tracking-tight text-white">
					{title}
				</h3>
			</div>
			<div className="flex items-center gap-x-2 p-4 py-12">{children}</div>
			<div className="border-t border-white/10 p-4">
				<p className="text-neutral-400 text-sm">{description}</p>
			</div>
		</div>
	);
}

type CopyButtonProps = ButtonProps & {
	test: string;
};

function CopyButton({
	className,
	variant = 'ghost',
	size = 'icon',
	test,
	...props
}: CopyButtonProps) {
	const [copied, setCopied] = React.useState<boolean>(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(test);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch (err) {
			console.error('Failed to copy text: ', err);
		}
	};

	return (
		<Button
			variant={variant}
			size={size}
			className={cn('disabled:opacity-100 relative hover:bg-white/10', className)}
			onClick={handleCopy}
			aria-label={copied ? 'Copied' : 'Copy to clipboard'}
			disabled={copied || props.disabled}
			{...props}
		>
			<div
				className={cn(
					'transition-all absolute inset-0 flex items-center justify-center',
					copied ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
				)}
			>
				<Check className="size-3.5 stroke-emerald-500" aria-hidden="true" />
			</div>
			<div
				className={cn(
					'absolute inset-0 flex items-center justify-center transition-all',
					copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100',
				)}
			>
				<Copy aria-hidden="true" className="size-3.5" />
			</div>
		</Button>
	);
}
