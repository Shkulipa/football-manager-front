'use client';
import cn from 'classnames';
// https://www.npmjs.com/package/react-pro-sidebar
import {
	Sidebar as SideBarReactPro,
	Menu,
	MenuItem,
	sidebarClasses
} from 'react-pro-sidebar';
import type { CSSObject, MenuItemStyles } from 'react-pro-sidebar';
import { Arrow, Cup, SingleMatch, Stadium, Team } from '@/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.scss';
import { ISidebarProps } from './Sidebar.types';
import { BtnIcon } from '..';
import { ROUTES } from '@/constants/routes.enum';
import { useAppSelector } from '@/hooks/redux';
import { Logout } from './components/Logout/Logout';
import { Login } from './components/Login/Login';
import { Chat } from '@/icons/Chat';
import { Shop } from '@/icons/Shop';
import { Box } from '@/icons/Box';
import { Contract } from '@/icons/Contract';
import { Auction } from '@/icons/Auction';
import { Search } from '@/icons/Search';
import { Profile } from '@/icons/Profile';

interface IAuthorizedRoute {
	icon: JSX.Element;
	link: string;
	label: string;
}
export const publicRoutes: IAuthorizedRoute[] = [
	{
		icon: <Stadium width={32} height={32} />,
		link: ROUTES.HOME,
		label: 'Home'
	},
	{
		icon: <SingleMatch width={32} height={32} />,
		link: ROUTES.SINGLE_MATCH,
		label: 'Single Match'
	},
	{
		icon: <Search width={35} height={35} />,
		link: ROUTES.SEARCH,
		label: 'Search'
	},
	{
		icon: <Contract width={24} height={24} />,
		link: ROUTES.RULES,
		label: 'Rules'
	}
];
export const authorizedRoutes: IAuthorizedRoute[] = [
	{
		icon: <Team width={28} height={28} />,
		link: ROUTES.USER_TEAM,
		label: 'Your Team'
	},
	{
		icon: <Cup width={28} height={28} />,
		link: ROUTES.RATING,
		label: 'Rating'
	},
	{
		icon: <Chat width={28} height={28} />,
		link: ROUTES.MESSAGES,
		label: 'Messages'
	},
	{
		icon: <Shop width={28} height={28} />,
		link: ROUTES.SHOP,
		label: 'Shop'
	},
	{
		icon: <Box width={35} height={35} />,
		link: ROUTES.INVENTORY,
		label: 'Inventory'
	},
	{
		icon: <Auction width={35} height={35} />,
		link: ROUTES.AUCTION,
		label: 'Auction'
	},
	{
		icon: <Profile width={24} height={24} />,
		link: ROUTES.PROFILE,
		label: 'Profile'
	}
];

export function Sidebar({
	isCollapseSidebar,
	setCollapseSidebar
}: ISidebarProps): JSX.Element {
	const { user } = useAppSelector(state => state.userReducer);
	const pathname = usePathname();

	const isRouteActive = (route: string) => {
		if (route === ROUTES.HOME) {
			return pathname === route;
		}

		return pathname.startsWith(route);
	};

	const authorization = user ? <Logout /> : <Login />;

	const sidebarRootStyles: CSSObject = {
		height: '100%',
		border: '2px solid #0B1220',
		borderRight: '2px solid #0B1220',
		boxShadow: '4px 4px 0 #0B1220, inset 0 0 0 2px #243B55',
		backgroundColor: '#1B2A41',
		[`.${sidebarClasses.container}`]: {
			display: 'flex',
			flexDirection: 'column',
			gap: '8px',
			padding: '8px',
			backgroundColor: 'transparent'
		}
	};

	const menuRootStyles: CSSObject = {
		backgroundColor: 'transparent'
	};

	const menuItemStyles: MenuItemStyles = {
		root: {
			marginBottom: '8px',
			[`&:last-child`]: {
				marginBottom: 0
			}
		},
		button: ({ active }) => ({
			position: 'relative',
			minHeight: '48px',
			overflow: 'hidden',
			padding: '8px 12px',
			color: '#F7F4EA',
			backgroundColor: active ? '#2E6B3A' : '#243B55',
			border: '2px solid #0B1220',
			boxShadow: active ? 'none' : '2px 2px 0 #0B1220',
			transform: active ? 'translate(2px, 2px)' : 'translate(0, 0)',
			transition:
				'background-color 0.12s steps(2, end), color 0.12s steps(2, end), transform 0.12s steps(2, end), box-shadow 0.12s steps(2, end)',
			[`&::before`]: {
				content: '""',
				position: 'absolute',
				inset: '0 auto 0 0',
				width: active ? '6px' : 0,
				backgroundColor: '#D9A441',
				transition: 'width 0.12s steps(2, end)'
			},
			[`&:hover`]: {
				color: '#F7F4EA',
				backgroundColor: '#2E6B3A',
				boxShadow: 'none',
				transform: 'translate(2px, 2px)'
			},
			[`&:hover::before`]: {
				width: '6px'
			},
			[`&:focus-visible`]: {
				outline: '2px solid #F4E3B2',
				outlineOffset: '2px'
			}
		}),
		icon: {
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			minWidth: '32px',
			width: '32px',
			height: '32px',
			marginRight: '12px',
			color: 'inherit',
			backgroundColor: '#1B2A41',
			border: '2px solid #0B1220',
			[`& svg`]: {
				width: '22px',
				height: '22px'
			},
			[`& svg *`]: {
				fill: 'currentColor',
				stroke: 'currentColor'
			}
		},
		label: {
			position: 'relative',
			zIndex: 1,
			maxWidth: isCollapseSidebar ? 0 : '160px',
			opacity: isCollapseSidebar ? 0 : 1,
			color: 'inherit',
			fontSize: '15px',
			fontWeight: 700,
			lineHeight: 1,
			letterSpacing: '0.04em',
			textTransform: 'uppercase',
			transition: 'max-width 0.2s ease, opacity 0.12s linear'
		}
	};

	const renderAuthorizedRoutes =
		user &&
		authorizedRoutes.map(r => (
			<MenuItem
				key={r.label}
				icon={r.icon}
				active={isRouteActive(r.link)}
				component={<Link href={r.link} />}
			>
				{r.label}
			</MenuItem>
		));
	const renderPublicRoutes = publicRoutes.map(r => (
		<MenuItem
			key={r.label}
			icon={r.icon}
			active={isRouteActive(r.link)}
			component={<Link href={r.link} />}
		>
			{r.label}
		</MenuItem>
	));

	return (
		<div className={cn(styles.sidebarWrapper)}>
			<BtnIcon
				onClick={setCollapseSidebar}
				className={cn(styles.collapseBtn, {
					[styles.flip]: isCollapseSidebar
				})}
			>
				<Arrow direction="top" fill="#F7F4EA" />
			</BtnIcon>
			<SideBarReactPro
				collapsed={isCollapseSidebar}
				className={cn(styles.sidebar)}
				backgroundColor="transparent"
				width={'248px'}
				rootStyles={sidebarRootStyles}
			>
				<Menu rootStyles={menuRootStyles} menuItemStyles={menuItemStyles}>
					{renderPublicRoutes}
					{renderAuthorizedRoutes}
					{authorization}
				</Menu>
			</SideBarReactPro>
		</div>
	);
}
