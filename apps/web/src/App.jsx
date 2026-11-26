import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import ScrollToTop from '@/components/ScrollToTop';
import CustomSiteCode from '@/components/builder/CustomSiteCode';
import CookieConsent from '@/components/builder/CookieConsent';
import WhatsAppBubble from '@/components/builder/WhatsAppBubble';
import { EcommerceCartProvider } from '@/components/builder/blocks/EcommerceCart';
import EcommerceCheckoutSuccess from '@/components/builder/blocks/EcommerceCheckoutSuccess';
import HomePage_system_home from "@/pages/builder/home/HomePage";
import ShopPage_system_shop from "@/pages/builder/shop/ShopPage";
import ContactPage_system_contact from "@/pages/builder/contact/ContactPage";
import TestimonialsPage_system_testimonials from "@/pages/builder/testimonials/TestimonialsPage";
import SearchPage_system from "@/pages/builder/search/SearchPage";
import CustomMugPage_system from "@/pages/builder/custom-mug/CustomMugPage";
import CustomOrderPage_system from "@/pages/builder/custom-order/CustomOrderPage";
import WoodenTagOrderPage from "@/pages/builder/custom-order/WoodenTagOrderPage";
import ReviewsPage_system from "@/pages/builder/reviews/ReviewsPage";
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import CollectionGalleryPage from '@/pages/builder/gallery/CollectionGalleryPage';
import LoginPage from '@/pages/builder/login/LoginPage';
import GalleryAdminPage from '@/pages/builder/gallery-admin/GalleryAdminPage';
import TestCheckoutPage from '@/pages/builder/test-checkout/TestCheckoutPage';
import DynamicProductPage_system from "@/pages/builder/dynamic-product/DynamicProductPage";
import '@/components/builder/styles/global.css';

function App() {
	return (
		<TooltipProvider>
			<EcommerceCartProvider>
				<AuthProvider>
				<Router>
					<ScrollToTop />
					<CustomSiteCode />
					<CookieConsent />
					<WhatsAppBubble />
					<EcommerceCheckoutSuccess />
					<Routes>
					<Route path={"/"} element={<HomePage_system_home />} />
					<Route path={"/shop"} element={<ShopPage_system_shop />} />
					<Route path={"/contact"} element={<ContactPage_system_contact />} />
					<Route path={"/testimonials"} element={<TestimonialsPage_system_testimonials />} />
					<Route path={"/search"} element={<SearchPage_system />} />
					<Route path={"/custom-mug"} element={<CustomMugPage_system />} />
					<Route path={"/order/:productKey"} element={<CustomOrderPage_system />} />
					<Route path={"/order/wooden-tag"} element={<WoodenTagOrderPage />} />
					<Route path={"/reviews"} element={<ReviewsPage_system />} />
					<Route path="/personalised-metal-pet-tags" element={<CollectionGalleryPage collectionKey="metal-tags" />} />
					<Route path="/engraved-wooden-pet-tags" element={<CollectionGalleryPage collectionKey="wooden-tags" />} />
					<Route path="/custom-photo-products" element={<CollectionGalleryPage collectionKey="photo-products" />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/test-checkout" element={<TestCheckoutPage />} />
					<Route path="/gallery-admin" element={<ProtectedRoute><GalleryAdminPage /></ProtectedRoute>} />
					<Route path={"/:slug"} element={<DynamicProductPage_system />} />
					<Route path={"/product/:slug"} element={<DynamicProductPage_system />} />
					</Routes>
				</Router>
				</AuthProvider>
			</EcommerceCartProvider>
			<Toaster />
		</TooltipProvider>
	);
}

export default App;
