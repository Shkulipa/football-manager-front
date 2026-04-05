'use client';

import { useAppDispatch } from '@/hooks/redux';
import { Login } from '@/icons';
import { MenuItem, menuClasses } from 'react-pro-sidebar';
import { logout } from '@/layouts/AuthLayout/store/user';

export const Logout = (): JSX.Element => {
	const dispatch = useAppDispatch();

	const logoutHandler = () => {
		dispatch(logout());
	};

	return (
		<MenuItem
			icon={<Login fill="red" width={30} height={30} direction="down" />}
			onClick={logoutHandler}
			rootStyles={{
				[`.${menuClasses.button}`]: {
					backgroundColor: '#4A2630'
				},
				[`.${menuClasses.button}:hover`]: {
					backgroundColor: '#C84B3A'
				}
			}}
		>
			Logout
		</MenuItem>
	);
};
