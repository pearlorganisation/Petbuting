import React from 'react';
import BlockNavigation from '@/components/builder/blocks/BlockNavigation';
import HeaderCartButton from '@/components/builder/blocks/HeaderCartButton';
import SocialIcons from '@/components/builder/SocialIcons';

export default function Header() {
	return (
		<BlockNavigation
			logoSrc={"https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/0e2d7392-9b6e-493e-a34e-1f2732db9f61-OO7Kab2To7rHsX6j.png?width=768&fit=scale-down"}
			logoText={"Home"}
			logoAlt={"Pet Bunting home"}
			logoHref={"/"}
			logoHeightDesktop={72}
			logoHeightMobile={58}
			isLogoVisible
			layout={"desktop-1"}
			mobileLayout={"mobile-1"}
			mobileLinksAlignment={"right"}
			isSticky
			isCartVisible
			socialIconsNode={<SocialIcons variant="header" />}
			cartIconSize={"24px"}
			style={{
				"--width": "1100px",
				"--padding-top": "8px",
				"--padding": "8px 24px",
				"--padding-right": "24px",
				"--padding-bottom": "8px",
				"--padding-left": "24px",
				"--m-padding-top": "6px",
				"--m-padding": "6px 16px",
				"--m-padding-right": "16px",
				"--m-padding-bottom": "6px",
				"--m-padding-left": "16px",
				"--logo-width": "72px",
				"--cartIconSize": "24px",
				"--link-spacing": "24px",
				"--m-logo-width": "58px",
				"--m-link-spacing": "24px",
				"--element-spacing": "24px",
				"--contrastBackgroundColor": "rgb(198, 207, 219)",
				"--nav-bg": "#faf5ee",
				"--nav-link-color": "rgb(79, 73, 68)",
				"--nav-link-text-color": "rgb(79, 73, 68)",
				"--nav-link-color-hover": "rgb(0, 0, 0)",
				"--nav-link-text-color-hover": "rgb(0, 0, 0)"
			}}
			nav={[
				{
					id: "home",
					href: "/",
					text: "Home",
					isHidden: false,
					hasDropdown: false
				},
				{
					id: "shop",
					href: "/shop",
					text: "Shop",
					isHidden: false,
					hasDropdown: false
				},
				{
					id: "reviews",
					href: "/reviews",
					text: "Reviews",
					isHidden: false,
					hasDropdown: false
				},
				{
					id: "contact",
					href: "/contact",
					text: "Contact",
					isHidden: false,
					hasDropdown: false
				}
			]}
			cartButton={HeaderCartButton}
		/>
	);
}
