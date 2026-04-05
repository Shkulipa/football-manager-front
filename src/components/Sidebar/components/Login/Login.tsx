'use client';

import { ROUTES } from '@/constants/routes.enum';
import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { MenuItem } from 'react-pro-sidebar';
import { Login as LoginIcon } from '@/icons';

export const Login = () => {
	const pathname = usePathname();
	const isAuthRoute = pathname.startsWith('/auth');

	return (
		<MenuItem
			active={isAuthRoute}
			icon={<LoginIcon width={30} height={30} />}
			component={<Link href={ROUTES.AUTH_SIGN_IN} />}
		>
			Log in
		</MenuItem>
	);
};
