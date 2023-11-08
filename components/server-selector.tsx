'use client';

import { Guild } from 'discord.js';
import * as React from 'react';
import { CaretSortIcon, CheckIcon } from '@radix-ui/react-icons';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import ServerAvatar from './server-avatar';

interface ComponentProps {
	guilds: Guild[];
}

export default function ServerSelector({ guilds }: ComponentProps) {
	const [open, setOpen] = React.useState(false);
	const [value, setValue] = React.useState('');

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button variant='outline' role='combobox' aria-expanded={open} className='justify-between h-30 p-0'>
					{value ? (
						<ServerAvatar guild={guilds.find((guild) => guild.name === value)!} />
					) : (
						<div className='px-4 py-2 w-[200px] h-[40px] text-left flex items-center'>Select server...</div>
					)}
					<CaretSortIcon className='ml-2 h-4 w-4 shrink-0 opacity-50' />
				</Button>
			</PopoverTrigger>
			<PopoverContent side='bottom' className='p-0 max-h-[500px] w-[226px]'>
				<Command>
					<CommandInput placeholder='Search server...' className='h-9' />
					<CommandEmpty>No server found.</CommandEmpty>
					<CommandList>
						<CommandGroup>
							{guilds.map((guild) => (
								<CommandItem
									key={guild.id}
									value={guild.name}
									onSelect={(currentValue) => {
										setValue(currentValue === value ? '' : currentValue);
										setOpen(false);
									}}
								>
									<ServerAvatar guild={guild} />
									<CheckIcon className={cn('ml-auto h-4 w-4', value === guild.id ? 'opacity-100' : 'opacity-0')} />
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}
