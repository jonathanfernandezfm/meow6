import { Guild } from 'discord.js';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ComponentProps {
	guild: Guild;
}

export default function ServerAvatar({ guild }: ComponentProps) {
	return (
		<div className='flex items-center gap-2 w-[200px] h-[40px] px-2 py-1'>
			<Avatar className='w-6 h-6'>
				<AvatarImage src={`https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png` ?? '/mememan.webp'} />
				<AvatarFallback>{guild.name.substring(0, 2)}</AvatarFallback>
			</Avatar>
			<div className='text-md text-ellipsis overflow-hidden line-clamp-1 text-left'>{guild.name}</div>
		</div>
	);
}
