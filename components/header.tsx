import { SignInButton } from './auth/auth-buttons';

function Header() {
	return (
		<div className='fixed top-0 h-20 p-4 w-full border-b-[1px] border-r-zinc-300 flex items-center justify-end'>
			<SignInButton />
		</div>
	);
}

export default Header;
