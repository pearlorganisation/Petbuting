import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import '../gallery-admin/gallery-admin.css';

const GOOGLE_FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

export default function LoginPage() {
	const { login } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);

	const from = location.state?.from?.pathname || '/gallery-admin';

	const onSubmit = async (e) => {
		e.preventDefault();
		setBusy(true);
		setError(null);
		try {
			await login(email, password);
			navigate(from, { replace: true });
		} catch (err) {
			setError('Incorrect email or password. Please try again.');
		} finally {
			setBusy(false);
		}
	};

	return (
		<>
			<Helmet>
				<title>Sign in | Pet Bunting</title>
				<meta name="description" content="Sign in to manage the Pet Bunting product galleries." />
			</Helmet>
			<Page pageId="login" locale="system" googleFontsHref={GOOGLE_FONTS_HREF}>
				<Header />
				<div className="page__blocks">
					<section className="pb-login">
						<div className="pb-login__card">
							<span className="pb-eyebrow">Gallery Manager</span>
							<h1>Sign in</h1>
							<p className="pb-login__lead">
								Sign in to upload and manage product photographs across your collections.
							</p>
							<form onSubmit={onSubmit} className="pb-login__form">
								<label className="pb-login__field">
									<span>Email</span>
									<input
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										required
										autoComplete="email"
									/>
								</label>
								<label className="pb-login__field">
									<span>Password</span>
									<input
										type="password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										required
										autoComplete="current-password"
									/>
								</label>
								{error ? <p className="pb-login__error">{error}</p> : null}
								<button
									type="submit"
									className="pb-btn pb-btn--primary"
									disabled={busy}
								>
									{busy ? 'Signing in…' : 'Sign in'}
								</button>
							</form>
							<a href="/" className="pb-login__back">
								← Back to Pet Bunting
							</a>
						</div>
					</section>
				</div>
			</Page>
		</>
	);
}
