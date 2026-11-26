import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import Page from '@/components/builder/Page';
import Header from '@/pages/builder/shared/Header';
import pb from '@/lib/pocketbaseClient';
import {
	GALLERY_COLLECTIONS,
	getGalleryImageSrc,
} from '@/pages/builder/gallery/CollectionGalleryPage';
import './gallery-admin.css';

const GOOGLE_FONTS_HREF =
	'https://cdn.zyrosite.com/u1/google-fonts/font-faces?family=Young%20Serif:wght@400&family=Hanken%20Grotesk:wght@400&family=Inter:wght@500&family=Roboto:wght@400&display=swap';

const COLLECTION_KEYS = ['metal-tags', 'wooden-tags', 'photo-products'];

export default function GalleryAdminPage() {
	const { logout } = useAuth();
	const [activeKey, setActiveKey] = useState('metal-tags');
	const [images, setImages] = useState([]);
	const [loading, setLoading] = useState(true);
	const [title, setTitle] = useState('');
	const [alt, setAlt] = useState('');
	const [file, setFile] = useState(null);
	const [busy, setBusy] = useState(false);
	const [msg, setMsg] = useState(null);

	const load = async (key) => {
		setLoading(true);
		try {
			const records = await pb.collection('gallery_images').getFullList({
				filter: `collection_key = "${key}"`,
				sort: 'sort_order,created',
			});
			setImages(records);
		} catch (e) {
			setImages([]);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load(activeKey);
	}, [activeKey]);

	const onUpload = async (e) => {
		e.preventDefault();
		if (!file) {
			setMsg('Please choose an image file.');
			return;
		}
		setBusy(true);
		setMsg(null);
		try {
			const formData = new FormData();
			formData.append('collection_key', activeKey);
			formData.append('image_file', file);
			if (title) formData.append('title', title);
			if (alt) formData.append('alt_text', alt);
			formData.append('sort_order', images.length + 1);
			await pb.collection('gallery_images').create(formData);
			setTitle('');
			setAlt('');
			setFile(null);
			setMsg('Photograph added to the gallery.');
			await load(activeKey);
		} catch (err) {
			setMsg('Could not upload the photograph. Please try again.');
		} finally {
			setBusy(false);
		}
	};

	const onDelete = async (id) => {
		if (!window.confirm('Remove this photograph from the gallery?')) return;
		try {
			await pb.collection('gallery_images').delete(id);
			await load(activeKey);
		} catch (e) {
			setMsg('Could not delete the photograph.');
		}
	};

	return (
		<>
			<Helmet>
				<title>Gallery Manager | Pet Bunting</title>
				<meta name="description" content="Manage Pet Bunting product gallery photographs." />
			</Helmet>
			<Page pageId="gallery-admin" locale="system" googleFontsHref={GOOGLE_FONTS_HREF}>
				<Header />
				<div className="page__blocks">
					<section className="pb-gadmin">
						<div className="pb-gadmin__inner">
							<div className="pb-gadmin__head">
								<div>
									<span className="pb-eyebrow">Gallery Manager</span>
									<h1>Product Photographs</h1>
								</div>
								<button
									type="button"
									className="pb-btn pb-btn--outline pb-btn--sm"
									onClick={logout}
								>
									Sign out
								</button>
							</div>

							<div className="pb-gadmin__tabs">
								{COLLECTION_KEYS.map((key) => (
									<button
										key={key}
										type="button"
										className={`pb-gadmin__tab${key === activeKey ? ' pb-gadmin__tab--active' : ''}`}
										onClick={() => setActiveKey(key)}
									>
										{GALLERY_COLLECTIONS[key].title}
									</button>
								))}
							</div>

							<form className="pb-gadmin__upload" onSubmit={onUpload}>
								<h2>Add a photograph</h2>
								<div className="pb-gadmin__upload-grid">
									<label className="pb-gadmin__field">
										<span>Image file</span>
										<input
											type="file"
											accept="image/jpeg,image/png,image/webp"
											onChange={(e) => setFile(e.target.files[0] || null)}
											required
										/>
									</label>
									<label className="pb-gadmin__field">
										<span>Title (optional)</span>
										<input
											type="text"
											value={title}
											onChange={(e) => setTitle(e.target.value)}
											maxLength={200}
										/>
									</label>
									<label className="pb-gadmin__field pb-gadmin__field--full">
										<span>Description / alt text (optional)</span>
										<input
											type="text"
											value={alt}
											onChange={(e) => setAlt(e.target.value)}
											maxLength={400}
										/>
									</label>
								</div>
								<button
									type="submit"
									className="pb-btn pb-btn--primary pb-btn--sm"
									disabled={busy}
								>
									{busy ? 'Uploading…' : 'Add to gallery'}
								</button>
								{msg ? <p className="pb-gadmin__msg">{msg}</p> : null}
							</form>

							<div className="pb-gadmin__list">
								<h2>Current photographs ({images.length})</h2>
								{loading ? (
									<p>Loading…</p>
								) : images.length === 0 ? (
									<p>No photographs yet. Upload your first image above.</p>
								) : (
									<div className="pb-gadmin__thumbs">
										{images.map((img) => (
											<div className="pb-gadmin__thumb" key={img.id}>
												<div className="pb-gadmin__thumb-media">
													<img
														src={getGalleryImageSrc(img)}
														alt={img.alt_text || img.title || ''}
													/>
												</div>
												<span className="pb-gadmin__thumb-title">
													{img.title || 'Untitled'}
												</span>
												<button
													type="button"
													className="pb-gadmin__delete"
													onClick={() => onDelete(img.id)}
												>
													Remove
												</button>
											</div>
										))}
									</div>
								)}
							</div>
						</div>
					</section>
				</div>
			</Page>
		</>
	);
}
