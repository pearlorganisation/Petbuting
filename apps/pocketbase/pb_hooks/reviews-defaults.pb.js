/// <reference path="../pb_data/types.d.ts" />

// Force every newly submitted review into the pending moderation queue and
// strip any self-assigned verified-purchase flag. This runs before the save
// so a submitter can never bypass moderation or grant themselves trust signals.
onRecordCreateRequest((e) => {
	e.record.set("status", "pending");
	e.record.set("verified_purchase", false);
}, "reviews");

// Notify the business owner that a review is awaiting moderation.
onRecordAfterCreateSuccess((e) => {
	const r = e.record;

	const destinationEmail = "hello@petbunting.com";
	const dashboardLink =
		"https://ai-builder.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8?openDrawer=data";

	const customerName = r.getString("customer_name");
	const email = r.getString("email");
	const product = r.getString("product_purchased");
	const category = r.getString("category");
	const rating = r.getInt("rating");
	const title = r.getString("review_title");
	const body = r.getString("review_body");

	const categoryLabels = {
		"metal-tags": "Metal Name Tags",
		"wooden-tags": "Wooden Name Tags",
		"custom-mugs": "Custom Printed Mugs",
		"pet-accessories": "Pet Accessories",
		gifts: "Gifts",
	};
	const categoryLabel = categoryLabels[category] || category;

	const escapeHtml = (value) =>
		String(value == null ? "" : value)
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")
			.replace(/"/g, "&quot;");

	const fontFamily =
		"verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

	const rows = [
		["Customer name", customerName],
		["Email", email],
		["Product purchased", product],
		["Category", categoryLabel],
		["Rating", rating + " / 5"],
		["Review title", title],
		["Review", body],
	]
		.map(
			([label, value]) =>
				`<tr>` +
				`<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;width:180px;">${escapeHtml(
					label,
				)}</td>` +
				`<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(
					value || "—",
				)}</td>` +
				`</tr>`,
		)
		.join("");

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>New Customer Review Awaiting Moderation</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#6b2737;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">New Customer Review</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#dcc090;letter-spacing:0.08em;">Awaiting moderation</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								A new customer review has been submitted and is waiting to be approved before it appears on your website.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								${rows}
							</table>
							<p style="margin:0 0 24px;font-family:${fontFamily};font-size:13px;line-height:1.6;color:#5c4a3e;">
								${
									r.getStringSlice("pet_photo").length > 0
										? "The customer's pet photograph is attached to this email."
										: "No photograph was attached to this review."
								}
							</p>
							<table cellpadding="0" cellspacing="0">
								<tr>
									<td style="background-color:#6b2737;border-radius:2px;">
										<a href="${dashboardLink}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${fontFamily};font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#faf5ee;text-decoration:none;">Moderate in Dashboard</a>
									</td>
								</tr>
							</table>
							<p style="margin:24px 0 0;font-family:${fontFamily};font-size:12px;color:#8a7868;font-style:italic;">
								To publish a review, set its status to "approved". To mark a genuine purchase, tick "verified_purchase".
							</p>
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;

	const message = new MailerMessage({
		from: { name: "Pet Bunting Reviews" },
		to: [{ address: destinationEmail }],
		subject: `New Review Awaiting Moderation — ${customerName}`,
		html,
	});

	const fsys = $app.newFilesystem();
	const readers = {};
	try {
		const photos = r.getStringSlice("pet_photo");
		for (const name of photos) {
			readers[name] = fsys.getReader(r.baseFilesPath() + "/" + name);
		}
		message.attachments = readers;
		$app.newMailClient().send(message);
	} catch (err) {
		$app
			.logger()
			.error(
				"review moderation notification email failed",
				"customer",
				customerName,
				"err",
				String(err),
			);
	} finally {
		for (const name in readers) {
			try {
				readers[name].close();
			} catch (_) {
				// ignore
			}
		}
		fsys.close();
	}

	e.next();
}, "reviews");
