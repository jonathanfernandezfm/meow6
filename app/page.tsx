import { SignInButton } from '@/components/auth/auth-buttons';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/route';
import { Guild } from 'discord.js';
import ServerSelector from '@/components/server-selector';
import ServerAvatar from '@/components/server-avatar';

export default async function Home() {
	const session = await getServerSession(authOptions);
	const guilds = await fetch('https://discord.com/api/users/@me/guilds', {
		headers: {
			Authorization: `Bearer ${session?.accessToken}`,
		},
	}).then((res) => res.json());

	return (
		<div>
			<SignInButton />

			<div className='mt-10'>
				<ServerSelector guilds={guilds} />
			</div>
			{guilds && guilds.length && guilds.map((guild: Guild) => <div key={guild.id}>{/* <ServerAvatar guild={guild} /> */}</div>)}
		</div>
	);
}
