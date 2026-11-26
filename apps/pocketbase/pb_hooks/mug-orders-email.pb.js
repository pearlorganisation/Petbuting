/// <reference path="../pb_data/types.d.ts" />

onRecordAfterCreateSuccess((e) => {
	const r = e.record;

	const destinationEmail = "hello@petbunting.com";
	const dashboardLink = "https://ai-builder.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8?openDrawer=data";

	const orderRef = r.getString("order_ref");
	const customerName = r.getString("customer_name");
	const email = r.getString("email");
	const phone = r.getString("phone");
	const petName = r.getString("pet_name");
	const design = r.getString("design");
	const mugType = r.getString("mug_type");
	const quantity = r.getInt("quantity");
	const instructions = r.getString("instructions");

	const escapeHtml = (value) => String(value == null ? "" : value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

	const fontFamily = "verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

	const rows = [
		["Order reference", orderRef],
		["Customer name", customerName],
		["Email", email],
		["Contact number", phone],
		["Pet's name", petName],
		["Mug type", mugType],
		["Design style", design],
		["Quantity", String(quantity)],
		["Additional instructions", instructions],
	]
		.map(([label, value]) => (
			`<tr>`
			+ `<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;width:180px;">${escapeHtml(label)}</td>`
			+ `<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(value || "—")}</td>`
			+ `</tr>`
		))
		.join("");

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>New Custom Pet Mug Order</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#6b2737;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">New Custom Pet Mug Order</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#dcc090;letter-spacing:0.08em;">Reference: ${escapeHtml(orderRef)}</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								A new personalised pet mug order has been submitted. The customer's photograph and personalisation details are below, and the original photograph is attached to this email.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								${rows}
							</table>
							<p style="margin:0 0 8px;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;">Customer's photograph</p>
							<p style="margin:0 0 24px;font-family:${fontFamily};font-size:13px;line-height:1.6;color:#5c4a3e;">
								The original uploaded photograph is attached to this email. You can also view the full order record and download the image from your website's order management dashboard.
							</p>
							<table cellpadding="0" cellspacing="0">
								<tr>
									<td style="background-color:#6b2737;border-radius:2px;">
										<a href="${dashboardLink}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${fontFamily};font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#faf5ee;text-decoration:none;">View Order Dashboard</a>
									</td>
								</tr>
							</table>
							<p style="margin:24px 0 0;font-family:${fontFamily};font-size:12px;color:#8a7868;font-style:italic;">
								Payment is processed separately through the store checkout. Match this order to the store payment by the customer's email address.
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
		from: { name: "Pet Bunting Orders" },
		to: [{ address: destinationEmail }],
		subject: `New Custom Pet Mug Order — ${orderRef}`,
		html,
	});

	// Attach the original uploaded photograph so the business receives it directly.
	const fsys = $app.newFilesystem();
	const readers = {};
	try {
		const photos = r.getStringSlice("photo");
		for (const name of photos) {
			readers[name] = fsys.getReader(r.baseFilesPath() + "/" + name);
		}
		message.attachments = readers;
		$app.newMailClient().send(message);
	} catch (err) {
		$app.logger().error("mug order notification email failed", "ref", orderRef, "err", String(err));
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

	// ---- Customer confirmation email ----
	// Acknowledges that the mug personalisation + photo were received. The mug
	// is added to the cart separately; payment is completed through the store
	// checkout, so this email does NOT imply payment — it prompts the customer
	// to complete checkout.
	const customerHtml = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Payment pending — your custom mug request — Pet Bunting</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#6b2737;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">Thank you, ${escapeHtml(customerName)}!</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#dcc090;letter-spacing:0.08em;">Payment pending — no payment taken yet</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								We've received your photograph and personalisation details for your <strong>${escapeHtml(mugType)}</strong>. <strong>This is not an order confirmation — no payment has been taken yet.</strong> Your mug has been added to your cart. Please complete checkout to make your payment. Once payment is confirmed, you'll receive a separate order confirmation.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;width:200px;">Order reference</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(orderRef)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Mug</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(mugType)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Pet's name</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(petName)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Design style</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(design)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Quantity</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(String(quantity))}</td>
								</tr>
							</table>
							<p style="margin:0 0 24px;font-family:${fontFamily};font-size:14px;line-height:1.6;color:#5c4a3e;">
								To finish your order, return to your cart and complete checkout. Keep your order reference <strong>${escapeHtml(orderRef)}</strong> handy for any follow-up questions.
							</p>
							<p style="margin:0;font-family:${fontFamily};font-size:13px;line-height:1.6;color:#8a7868;font-style:italic;">
								Need to make a change? Reply to this email or contact us at hello@petbunting.com with your order reference.
							</p>
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;

	if (email) {
		const customerMessage = new MailerMessage({
			from: { name: "Pet Bunting" },
			to: [{ address: email }],
			subject: `Payment pending: your custom mug request — ${orderRef}`,
			html: customerHtml,
		});

		try {
			$app.newMailClient().send(customerMessage);
		} catch (err) {
			$app.logger().error("mug order customer confirmation failed", "ref", orderRef, "email", email, "err", String(err));
		}
	}

	e.next();
}, "mug_orders");
