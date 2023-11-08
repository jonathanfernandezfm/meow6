import { SignInButton } from '@/components/auth/auth-buttons';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/route';

export default async function Home() {
  return (
		<div>
			<div className='mt-10'>
			</div>
		</div>
	);
}
