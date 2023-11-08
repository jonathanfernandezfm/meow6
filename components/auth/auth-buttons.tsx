'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DiscordLogoIcon } from '@radix-ui/react-icons';

export function SignInButton() {
	const { data: session, status } = useSession();

	if (status === 'authenticated') {
		return (
			<div className='flex items-center gap-4 justify-normal'>
				<SignOutButton></SignOutButton>
				<Link href={`/`}>
					<Avatar>
						<AvatarImage src={session.user?.image ?? '/mememan.webp'} />
						<AvatarFallback>{session.user?.name?.substring(0, 2)}</AvatarFallback>
					</Avatar>
				</Link>
			</div>
		);
	}

	return (
		<Button disabled={status === 'loading'} onClick={() => signIn('discord')} className='flex gap-2'>
			<DiscordLogoIcon width={20} height={20} /> {status === 'loading' ? 'Loading...' : 'Sign in'}
		</Button>
	);
}

export function SignOutButton() {
	return <Button onClick={() => signOut()}>Sign out</Button>;
}
