/// <reference path="../pb_data/types.d.ts" />

// Fires when a customer submits a personalised order request through one of the
// five /order/* guided flows (metal tag, wooden tag, gift pack,
// message card, luxury gift box). These are order REQUESTS captured in the
// `custom_orders` collection — they are NOT paid ecommerce orders. The
// merchant is notified at hello@petbunting.com and the customer receives a
// confirmation acknowledging their request. Payment is arranged separately by
// the Pet Bunting team, so no payment status is implied here.
onRecordAfterCreateSuccess((e) => {
	const r = e.record;

	const merchantEmail = "hello@petbunting.com";
	const dashboardLink = "https://ai-builder.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8?openDrawer=data";

	const orderRef = r.getString("order_ref");
	const productType = r.getString("product_type");
	const customerName = r.getString("customer_name");
	const email = r.getString("email");
	const phone = r.getString("phone");
	const quantity = r.getInt("quantity");
	const instructions = r.getString("instructions");

	// personalization is a json field; clone via stringify so we can read it safely.
	let personalization = {};
	try {
		const raw = r.get("personalization");
		if (raw != null) {
			personalization = JSON.parse(JSON.stringify(raw));
		}
	} catch (_) {
		personalization = {};
	}

	const selections = Array.isArray(personalization.selections)
		? personalization.selections
		: [];
	const addOns = Array.isArray(personalization.add_ons)
		? personalization.add_ons
		: [];

	const escapeHtml = (value) => String(value == null ? "" : value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

	const fontFamily = "verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

	// ---- Merchant notification email ----
	const baseRows = [
		["Order reference", orderRef],
		["Product", productType],
		["Customer name", customerName],
		["Email", email],
		["Contact number", phone],
		["Quantity", String(quantity)],
	];

	const personalisationRows = selections
		.filter((s) => s && s.label)
		.map((s) => [s.label, s.value]);

	const addOnsText = addOns.length ? addOns.join(", ") : "";
	const addOnsRow = addOnsText ? [["Add-ons", addOnsText]] : [];

	const instructionsRow = instructions
		? [["Additional instructions", instructions]]
		: [];

	const allRows = baseRows
		.concat(personalisationRows)
		.concat(addOnsRow)
		.concat(instructionsRow)
		.map(([label, value]) => (
			`<tr>`
			+ `<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;width:200px;">${escapeHtml(label)}</td>`
			+ `<td style="padding:10px 16px;border:1px solid #e2d3bd;font-family:${fontFamily};font-size:14px;color:#2a1f1a;vertical-align:top;">${escapeHtml(value || "—")}</td>`
			+ `</tr>`
		))
		.join("");

	const merchantHtml = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>New Custom Order Request — ${escapeHtml(productType)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f0e6d6;font-family:${fontFamily};">
	<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0e6d6;padding:32px 0;">
		<tr>
			<td align="center">
				<table width="600" cellpadding="0" cellspacing="0" style="background-color:#fffaf3;border-radius:6px;overflow:hidden;border:1px solid #e2d3bd;">
					<tr>
						<td style="background-color:#6b2737;padding:28px 32px;">
							<h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#faf5ee;font-weight:400;">New Custom Order Request</h1>
							<p style="margin:6px 0 0;font-family:${fontFamily};font-size:13px;color:#dcc090;letter-spacing:0.08em;">Reference: ${escapeHtml(orderRef)}</p>
						</td>
					</tr>
					<tr>
						<td style="padding:28px 32px;">
							<p style="margin:0 0 20px;font-family:${fontFamily};font-size:15px;line-height:1.6;color:#2a1f1a;">
								A new personalised order request has been submitted through your website. The customer's personalisation details are below. This is a request, not a paid order — please contact the customer to confirm the details and arrange payment.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								${allRows}
							</table>
							<table cellpadding="0" cellspacing="0">
								<tr>
									<td style="background-color:#6b2737;border-radius:2px;">
										<a href="${dashboardLink}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${fontFamily};font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#faf5ee;text-decoration:none;">View Order Dashboard</a>
									</td>
								</tr>
							</table>
							<p style="margin:24px 0 0;font-family:${fontFamily};font-size:12px;color:#8a7868;font-style:italic;">
								A confirmation email has been sent to the customer. Match this request to the customer by their email address when arranging payment.
							</p>
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>
</body>
</html>`;

	const merchantMessage = new MailerMessage({
		from: { name: "Pet Bunting Orders" },
		to: [{ address: merchantEmail }],
		subject: `New Custom Order Request — ${orderRef} — ${productType}`,
		html: merchantHtml,
	});

	try {
		$app.newMailClient().send(merchantMessage);
	} catch (err) {
		$app.logger().error("custom order merchant notification failed", "ref", orderRef, "err", String(err));
	}

	// ---- Customer confirmation email ----
	// Sent to the customer to acknowledge their request. Does NOT imply payment.
	const customerHtml = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>Payment pending — your order request — Pet Bunting</title>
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
								We've received your personalised order request for <strong>${escapeHtml(productType)}</strong>. <strong>This is not an order confirmation — no payment has been taken yet.</strong> Our team will review your personalisation details and contact you shortly to confirm the details and arrange payment. You'll receive a separate order confirmation once payment is complete.
							</p>
							<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:24px;">
								<tr>
									<td style="padding:10px 16px;border:1px solid #e2d3bd;background:#faf5ee;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;vertical-align:top;width:200px;">Order reference</td>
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
							<p style="margin:0 0 8px;font-family:${fontFamily};font-size:13px;font-weight:700;color:#6b2737;">What happens next?</p>
							<p style="margin:0 0 24px;font-family:${fontFamily};font-size:14px;line-height:1.6;color:#5c4a3e;">
								Our team will be in touch using the contact details you provided to confirm your personalisation and arrange payment. Please keep your order reference <strong>${escapeHtml(orderRef)}</strong> handy for any follow-up questions.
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
			subject: `Payment pending: your order request — ${orderRef}`,
			html: customerHtml,
		});

		try {
			$app.newMailClient().send(customerMessage);
		} catch (err) {
			$app.logger().error("custom order customer confirmation failed", "ref", orderRef, "email", email, "err", String(err));
		}
	}

	e.next();
}, "custom_orders");
