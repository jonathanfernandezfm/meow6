import React from 'react';
import Link from 'next/link';
import { SignInButton } from './auth/auth-buttons';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import ServerSelector from './server-selector';
import { ModeToggle } from './ui/theme-toggle';
import { Crown, Gamepad2, Gavel, SmilePlus } from 'lucide-react';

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
						<Link href='/premium'>
							<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 hover:cursor-pointer'>
								<Crown size={18} />
								Premium
							</li>
						</Link>
						<hr className='relative my-2 before:content-["PREMIUM"] before:-translate-x-1/2 before:flex before:items-center text-white/40 before:px-1 before:absolute before:-top-1 before:h-2 before:bg-zinc-950 before:left-1/2 overflow-visible' />

						<Link href='/moderation'>
							<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 hover:cursor-pointer'>
								<Gavel size={18} />
								Moderation
							</li>
						</Link>
						<Link href='/reactions'>
							<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 hover:cursor-pointer'>
								<SmilePlus size={18} />
								Reactions
							</li>
						</Link>
						<Link href='/games'>
							<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 hover:cursor-pointer'>
								<Gamepad2 size={18} />
								Games
							</li>
						</Link>
						<hr className='relative my-2 before:content-["COMING_SOON"] before:-translate-x-1/2 before:flex before:items-center text-white/40 before:px-1 before:absolute before:-top-1 before:h-2 before:bg-zinc-950 before:left-1/2 overflow-visible' />
						<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 opacity-30'>
							<Crown size={18} />
							Premium
						</li>
						<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 opacity-30'>
							<Gavel size={18} />
							Moderation
						</li>
						<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 opacity-30'>
							<SmilePlus size={18} />
							Reactions
						</li>
						<li className='px-2 py-2 rounded-sm flex gap-2 items-center justify-start hover:bg-zinc-900 opacity-30'>
							<Gamepad2 size={18} />
							Games
						</li>
					</ul>
				</nav>
			</div>
			<div>
				<ModeToggle />
			</div>
		</section>
	);
}
