/// <reference path="../pb_data/types.d.ts" />

onRecordCreateRequest((e) => {
	e.next();

	const formName = "Contact form";
	const destinationEmail = "hello@petbunting.com";
	const fields = [
		{ key: "name", name: "Full name" },
		{ key: "email", name: "Email address" },
		{ key: "phone", name: "Phone number" },
		{ key: "enquiry_type", name: "Enquiry type" },
		{ key: "order_number", name: "Order number" },
		{ key: "message", name: "Message" },
	];
	const texts = {
		subject: "New contact enquiry from your website",
		title: "You have a new contact enquiry",
		previewText: "A customer has sent a message through your Contact page",
		websiteLabel: "Website:",
		formNameLabel: "Form name:",
		detailsLabel: "Details:",
		buttonText: "View Enquiries",
		buttonReply: "Reply",
	};
	const buttonLink = "https://ai-builder.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8?openDrawer=data";

	const escapeHtml = (value) => String(value == null ? "" : value)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

	const fontFamily = "verdana, geneva, sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
	const siteUrl = $app.settings().meta.appName;

	const formDetails = fields
		.map((field) => {
			const value = e.record.get(field.key);
			const text = Array.isArray(value) ? value.join(", ") : (value == null || value === "" ? "" : String(value));
			if (!text) return "";
			return `<strong>${escapeHtml(field.name)}</strong>: ${escapeHtml(text)}\n<br>`;
		})
		.filter((row) => row !== "")
		.join("");

	const emailFromSubmission = String(e.record.get("email") || "");

	const replyButton = emailFromSubmission
		? `<td style="padding-left: 16px;"></td>
			<td align="center" style="background-color: #ffffff; border-radius: 50px; mso-padding-alt: 15px 25px 15px 25px; mso-border-alt: 1px solid #dadce0; box-sizing: border-box;" class="w100pc">
				<a href="mailto:${escapeHtml(emailFromSubmission)}" target="_blank" style="padding: 15px 25px 15px 25px; border: solid 1px #dadce0; mso-padding-alt: 15px 25px 15px 25px; mso-border-alt: none; border-radius: 50px; font-family: ${fontFamily}; font-size: 14px; line-height: 17px; font-weight: bold; display: block; text-decoration: none; color: #673DE6;" class="txt_12">
					<span style="text-decoration: none; color: #673DE6;" class="cta">${escapeHtml(texts.buttonReply)}</span>
				</a>
			</td>`
		: "";

	const html = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<title>${escapeHtml(texts.title)}</title>
	<meta name="format-detection" content="telephone=no">
	<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
	<style type="text/css">
		* { margin-top: 0px; margin-bottom: 0px; padding: 0px; border: none; outline: none; -webkit-text-size-adjust: none; }
		body { margin: 0 !important; padding: 0 !important; width: 100% !important; -webkit-text-size-adjust: 100% !important; -ms-text-size-adjust: 100% !important; background-color: #F5F8FB; }
		img { border: 0 !important; display: block !important; outline: none !important; }
		table { border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px; }
		td { border-collapse: collapse; mso-line-height-rule: exactly; }
		@media only screen and (max-width: 640px) {
			.w100pc_e { width: 100% !important; }
			.mobile_cta { width: 80% !important; max-width: 80% !important; }
			.blockSides { width: 20px !important; }
			.txt_12 { font-size: 12px !important; line-height: 16px !important; }
		}
	</style>
</head>
<body style="margin: 0; padding: 0; width: 100% !important; background-color: #F5F8FB;">

	<table width="100%" cellpadding="0" cellspacing="0" align="center" style="background-color: #F5F8FB;">
		<tr>
			<td align="center" valign="top">
				<table width="640" cellpadding="0" cellspacing="0" style="width: 640px;" class="w100pc_e">
					<tr>
						<td align="center" valign="top">
							<table width="100%" cellpadding="0" cellspacing="0">
								<tr>
									<td width="20" style="line-height: 1px; font-size: 1px;">&nbsp;</td>
									<td align="center" valign="top">
										<table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ffffff;">
											<tr><td height="40" style="line-height: 1px; font-size: 1px;">&nbsp;</td></tr>
											<tr>
												<td align="center" valign="top">
													<table width="100%" cellpadding="0" cellspacing="0">
														<tr>
															<td width="40" class="blockSides">&nbsp;</td>
															<td align="center" valign="top">
																<table width="100%" cellpadding="0" cellspacing="0">
																	<tr>
																		<td align="left" valign="top" style="font-family: ${fontFamily}; font-size: 28px; line-height: 30px; font-weight: bold; color: #000000;" class="txt_12">
																			<span class="hed">${escapeHtml(texts.title)}</span>
																		</td>
																	</tr>
																	<tr><td height="24" style="line-height: 1px; font-size: 1px;">&nbsp;</td></tr>
																	<tr>
																		<td align="left" valign="top" style="font-family: ${fontFamily}; font-size: 14px; line-height: 20px; font-weight: 400; color: #000000;" class="txt_12">
																			<b>${escapeHtml(texts.websiteLabel)}</b> ${escapeHtml(siteUrl)}<br>
																			<b>${escapeHtml(texts.formNameLabel)}</b> ${escapeHtml(formName)}<br>
																			<b>${escapeHtml(texts.detailsLabel)}</b><br>
																			${formDetails}
																		</td>
																	</tr>
																	<tr><td height="25" style="line-height: 1px; font-size: 1px;">&nbsp;</td></tr>
																	<tr>
																		<td align="center" valign="top">
																			<table width="100%" cellpadding="0" cellspacing="0">
																				<tr>
																					<td align="left" valign="top">
																						<table cellspacing="0" cellpadding="0" border="0" class="mobile_cta">
																							<tr>
																								<td align="center" style="background-color: #673DE6; border-radius: 50px; mso-padding-alt: 15px 25px 15px 25px; mso-border-alt: 1px solid #673DE6; box-sizing: border-box;" class="w100pc">
																									<a href="${buttonLink}" target="_blank" style="padding: 15px 25px 15px 25px; border: solid 1px #673DE6; mso-padding-alt: 15px 25px 15px 25px; mso-border-alt: none; border-radius: 50px; font-family: ${fontFamily}; font-size: 14px; line-height: 17px; font-weight: bold; display: block; text-decoration: none; color: #ffffff;" class="txt_12">
																										<span style="text-decoration: none; color: #ffffff;" class="cta">${escapeHtml(texts.buttonText)}</span>
																									</a>
																								</td>${replyButton}
																							</tr>
																						</table>
																					</td>
																				</tr>
																			</table>
																		</td>
																	</tr>
																</table>
															</td>
															<td width="40" class="blockSides">&nbsp;</td>
														</tr>
													</table>
												</td>
											</tr>
											<tr><td height="20" style="line-height: 1px; font-size: 1px;">&nbsp;</td></tr>
										</table>
									</td>
									<td width="20" style="line-height: 1px; font-size: 1px;">&nbsp;</td>
								</tr>
							</table>
						</td>
					</tr>
				</table>
			</td>
		</tr>
	</table>

	<table width="100%" bgcolor="#F5F8FB">
		<tr><td height="50" style="background-color: #F5F8FB"></td></tr>
	</table>

</body>
</html>`;

	try {
		const message = new MailerMessage({
			from: { name: "Pet Bunting Contact" },
			to: [{ address: destinationEmail }],
			subject: texts.subject,
			html,
		});

		const fsys = $app.newFilesystem();
		const readers = {};
		try {
			const attachments = e.record.getStringSlice("attachment");
			for (const name of attachments) {
				readers[name] = fsys.getReader(e.record.baseFilesPath() + "/" + name);
			}
			message.attachments = readers;
			$app.newMailClient().send(message);
		} catch (err) {
			$app.logger().error("contact form submission email failed", "form", formName, "err", String(err));
		} finally {
			for (const name in readers) {
				try { readers[name].close(); } catch (_) {}
			}
			fsys.close();
		}
	} catch (err) {
		$app.logger().error("contact form email build failed", "form", formName, "err", String(err));
	}
}, "contact_form");
