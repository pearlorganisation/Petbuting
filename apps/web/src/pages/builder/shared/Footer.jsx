import React from 'react';
import SmartLink from '@/components/builder/SmartLink';
import SocialIcons from '@/components/builder/SocialIcons';

export default function Footer() {
	return (
		<footer className="pb-footer">
			<div className="pb-footer__inner">
				<div className="pb-footer__top">
					<div className="pb-footer__brand">
						<h3>Pet Bunting</h3>
						<p>Personalised pet gifts and accessories, crafted with love in Australia. Tags that keep them safe, mugs that preserve the memories.</p>
						<SocialIcons variant="footer" />
					</div>
					<div className="pb-footer__col">
						<h4>Shop</h4>
						<ul>
							<li><SmartLink to="/shop">All Products</SmartLink></li>
							<li><SmartLink to="/shop#shop-categories">Pet Tags</SmartLink></li>
							<li><SmartLink to="/custom-mug">Custom Mugs</SmartLink></li>
							<li><SmartLink to="/#gifts">Gift Packages</SmartLink></li>
							<li><SmartLink to="/#christmas">Christmas Collection</SmartLink></li>
						</ul>
					</div>
					<div className="pb-footer__col">
						<h4>Company</h4>
						<ul>
							<li><SmartLink to="/#our-story">About Pet Bunting</SmartLink></li>
							<li><SmartLink to="/contact">Contact</SmartLink></li>
							<li><SmartLink to="/#delivery">Shipping &amp; Delivery</SmartLink></li>
							<li><SmartLink to="/reviews">Reviews</SmartLink></li>
						</ul>
					</div>
					<div className="pb-footer__col">
						<h4>Get in Touch</h4>
						<div className="pb-footer__contact">
							<a href="mailto:hello@petbunting.com">hello@petbunting.com</a><br />
							Canberra, Australia
						</div>
					</div>
				</div>
				<div className="pb-footer__bottom">
					<p className="pb-footer__copy">© {new Date().getFullYear()} Pet Bunting — Personalised pet gifts, crafted with love in Australia.</p>
				</div>
			</div>
		</footer>
	);
}
