import React, { ReactNode } from 'react';
import Link from 'next/link';
import { SignInButton } from './auth/auth-buttons';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import ServerSelector from './server-selector';
import { ModeToggle } from './ui/theme-toggle';
import { Ban, Bot, CandlestickChart, Crown, Gamepad2, Gavel, Gift, Hand, MessageSquareDashed, Shapes, SmilePlus } from 'lucide-react';

interface NavigationMenuOption {
	label: string;
	link?: string;
	icon?: ReactNode;
	separator?: boolean;
}

const NavigationMenu: NavigationMenuOption[] = [
	{
		label: 'Premium',
		link: 'premium',
		icon: <Crown size={18} />,
	},
	{
		label: 'before:content-["MODERATION"]',
		separator: true,
	},
	{
		label: 'Moderation',
		link: '/moderation',
		icon: <Gavel size={18} />,
	},
	{
		label: 'Ban/Kick',
		link: '/bankick',
		icon: <Ban size={18} />,
	},
	{
		label: 'Anti-Spam',
		link: 'anti-spam',
		icon: <MessageSquareDashed size={18} />,
	},
	{
		label: 'before:content-["ROLES"]',
		separator: true,
	},
	{
		label: 'Reactions',
		link: '/reactions',
		icon: <SmilePlus size={18} />,
	},
	{
		label: 'Auto-Role',
		link: '/auto-role',
		icon: <Bot size={18} />,
	},
	{
		label: 'Welcome',
		link: '/welcome',
		icon: <Hand size={18} />,
	},
	{
		label: 'before:content-["FUN"]',
		separator: true,
	},
	{
		label: 'Games',
		link: '/games',
		icon: <Gamepad2 size={18} />,
	},
	{
		label: 'Quiz',
		link: '/quiz',
		icon: <Shapes size={18} />,
	},
	{
		label: 'Survey',
		link: '/survey',
		icon: <CandlestickChart size={18} />,
	},
	{
		label: 'Giveaway',
		link: '/giveaway',
		icon: <Gift size={18} />,
	},
];

export default async function Navbar() {
	const session = await getServerSession(authOptions);
	let guilds;

	if (session) {
		guilds = await fetch('https://discord.com/api/users/@me/guilds', {
			headers: {
				Authorization: `Bearer ${session?.accessToken}`,
			},
		}).then((res) => res.json());
	}

	return (
		<section className='flex h-full w-80 items-center shrink-0 flex-col justify-between border-r-[1px] border-r-zinc-300 p-6 dark:border-r-zinc-800'>
			<div className='w-full'>
				{session && <ServerSelector guilds={guilds} />}
				<nav className='text-lg'>
					<ul className='mt-6 flex flex-col gap-2 text-sm'>
						{NavigationMenu.map((menuNode) => {
							if (menuNode.separator) {
								return (
									<hr
										key={menuNode.link}
										className={`relative my-2 ${menuNode.label} before:-translate-x-1/2 before:flex before:items-center text-white/40 before:px-1 before:absolute before:-top-1 before:h-2 before:bg-zinc-950 before:left-1/2 overflow-visible`}
									/>
								);
							}

							return (
								<Link key={menuNode.link} href={menuNode.link!}>
									<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 hover:cursor-pointer'>
										{menuNode.icon}
										{menuNode.label}
									</li>
								</Link>
							);
						})}
					</ul>
				</nav>
			</div>
			<div>
				<ModeToggle />
			</div>
		</section>
	);
}
