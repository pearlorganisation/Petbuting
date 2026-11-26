/// <reference path="../pb_data/types.d.ts" />

// Order confirmation email — sent ONLY after payment is verified.
//
// The customer's initial "request received" email is sent by the after-create
// hooks (mug-orders-email.pb.js / custom-orders-email.pb.js) and is explicitly a
// pending-payment acknowledgement, NOT an order confirmation. This hook fires on
// record update: when `payment_status` becomes "paid" and no confirmation has
// been sent yet, it sends the real order confirmation and flips
// `confirmation_email_sent` to true.
//
// Idempotency: the `confirmation_email_sent` guard means duplicate Stripe webhook
// deliveries, repeated saves, or an admin re-saving a paid record each send at
// most one confirmation. A failed send leaves the flag false so a later retry can
// resend.

// ---- custom_orders: paid confirmation ----
onRecordAfterUpdateSuccess((e) => {
	const r = e.record;

	if (r.getString("payment_status") !== "paid" || r.getBool("confirmation_email_sent")) {
		e.next();
		return;
	}

	const escapeHtml = (value) => String(value == null ? "" : value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

	const fontFamily = "verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

	const orderRef = r.getString("order_ref");
	const productType = r.getString("product_type");
	const customerName = r.getString("customer_name");
	const email = r.getString("email");
	const quantity = r.getInt("quantity");

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Order confirmed — payment received — Pet Bunting</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#2f6b3f;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">Your order is confirmed, ${escapeHtml(customerName)}!</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#cfe6d2;letter-spacing:0.08em;">Payment received — Reference: ${escapeHtml(orderRef)}</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								We've received your payment for your <strong>${escapeHtml(productType)}</strong> and your order is now confirmed. Our team will begin crafting your personalised order shortly.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#2f6b3f;vertical-align:top;width:200px;">Payment status</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">Paid</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Order reference</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(orderRef)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Product</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(productType)}</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Quantity</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(String(quantity))}</td>
								</tr>
							</table>
							<p style="margin:0;font-family:${fontFamily};font-size:13px;line-height:1.6;color:#8a7868;font-style:italic;">
								Keep your order reference ${escapeHtml(orderRef)} handy. Need help? Reply to this email or contact us at hello@petbunting.com.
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
		const message = new MailerMessage({
			from: { name: "Pet Bunting" },
			to: [{ address: email }],
			subject: `Order confirmed — payment received — ${orderRef}`,
			html,
		});

		try {
			$app.newMailClient().send(message);
			r.set("confirmation_email_sent", true);
			app.save(r);
		} catch (err) {
			$app.logger().error("paid order confirmation email failed", "ref", orderRef, "err", String(err));
		}
	}

	e.next();
}, "custom_orders");

// ---- mug_orders: paid confirmation ----
onRecordAfterUpdateSuccess((e) => {
	const r = e.record;

	if (r.getString("payment_status") !== "paid" || r.getBool("confirmation_email_sent")) {
		e.next();
		return;
	}

	const escapeHtml = (value) => String(value == null ? "" : value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

	const fontFamily = "verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

	const orderRef = r.getString("order_ref");
	const customerName = r.getString("customer_name");
	const email = r.getString("email");
	const petName = r.getString("pet_name");
	const mugType = r.getString("mug_type");
	const design = r.getString("design");
	const quantity = r.getInt("quantity");

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Order confirmed — payment received — Pet Bunting</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#2f6b3f;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">Your order is confirmed, ${escapeHtml(customerName)}!</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#cfe6d2;letter-spacing:0.08em;">Payment received — Reference: ${escapeHtml(orderRef)}</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								We've received your payment for your <strong>${escapeHtml(mugType)}</strong> and your order is now confirmed. Our team will begin crafting your personalised pet mug shortly using the photo and details you provided.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#2f6b3f;vertical-align:top;width:200px;">Payment status</td>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">Paid</td>
								</tr>
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;">Order reference</td>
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
							<p style="margin:0;font-family:${fontFamily};font-size:13px;line-height:1.6;color:#8a7868;font-style:italic;">
								Keep your order reference ${escapeHtml(orderRef)} handy. Need help? Reply to this email or contact us at hello@petbunting.com.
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
		const message = new MailerMessage({
			from: { name: "Pet Bunting" },
			to: [{ address: email }],
			subject: `Order confirmed — payment received — ${orderRef}`,
			html,
		});

		try {
			$app.newMailClient().send(message);
			r.set("confirmation_email_sent", true);
			app.save(r);
		} catch (err) {
			$app.logger().error("paid order confirmation email failed", "ref", orderRef, "err", String(err));
		}
	}

	e.next();
}, "mug_orders");
