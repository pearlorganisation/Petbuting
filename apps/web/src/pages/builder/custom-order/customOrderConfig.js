// Configuration for the six step-by-step custom ordering flows.
// Prices are the user-confirmed AUD presentation prices. These are NOT store
// products — the flows capture personalisation and save an order request to the
// PocketBase `custom_orders` collection for the Pet Bunting administrator.

const METAL_IMG = 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/4238d7ea77935228ecd15c53aee88ecd.jpg';
const WOODEN_IMG = 'https://horizons-cdn.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/a44e82ce5ef09a930a58d75f960cff36.jpg';
const GIFT_PACK_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/59d1a487-6e9e-4e9c-965d-8b38f437a5c2.png';
const MESSAGE_CARD_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/02ae0b8f-e86b-4965-939f-4ec1e544f3d7.png';
const LUXURY_BOX_IMG = 'https://images.hostinger.com/d86565e4-4d4b-4a30-8826-a9c7141bc5a8/7d0bed10-b021-49e4-b62c-c145cffa2bf4.png';

export const PRODUCT_CONFIGS = {
	'metal-tag': {
		title: 'Custom Metal Pet Name Tag',
		eyebrow: 'Personalised Metal Tags',
		subtitle: 'Premium engraved metal tag in your choice of shape and finish.',
		priceLabel: 'A$35.00',
		priceCents: 3500,
		refPrefix: 'PB-METAL',
		productId: 'prod_01M77WT6W3VMHET93KRG6QQ44D',
		image: METAL_IMG,
		intro:
			'Design your personalised metal pet name tag. Choose a shape, select a metal finish, add your pet\'s details and review your design before placing your order.',
		steps: [
			{
				shortTitle: 'Shape',
				title: 'Step 1 — Choose Your Tag Shape',
				intro: 'Select the shape that suits your pet. Each tag is precision-cut from premium metal.',
				fields: [
					{
						id: 'shape', label: 'Tag Shape', type: 'choice', required: true,
						options: [
							{ id: 'heart', label: 'Heart', icon: 'heart' },
							{ id: 'bone', label: 'Bone', icon: 'bone' },
							{ id: 'paw', label: 'Paw', icon: 'paw' },
							{ id: 'circle', label: 'Circle', icon: 'circle' },
							{ id: 'oval', label: 'Oval', icon: 'oval' },
							{ id: 'star', label: 'Star', icon: 'star' },
						],
					},
				],
			},
			{
				shortTitle: 'Finish',
				title: 'Step 2 — Choose Your Metal Finish',
				intro: 'Choose between a warm gold or classic silver finish for your tag.',
				fields: [
					{
						id: 'finish', label: 'Metal Finish', type: 'choice', required: true,
						options: [
							{ id: 'gold', label: 'Gold', swatch: '#c9a96a' },
							{ id: 'silver', label: 'Silver', swatch: '#c4c9d1' },
						],
					},
				],
			},
			{
				shortTitle: 'Personalise',
				title: 'Step 3 — Personalise Your Pet Tag',
				intro: 'Enter the details to engrave. Front-side text appears on the front of the tag; back-side engraving is optional.',
				fields: [
					{ id: 'pet_name', label: "Pet's Name", type: 'text', required: true, placeholder: 'e.g. Tuluo', maxLength: 60 },
					{ id: 'front_text', label: 'Front-side engraving', type: 'text', required: true, placeholder: 'e.g. Tuluo', maxLength: 80 },
					{ id: 'back_text', label: 'Back-side engraving (optional)', type: 'text', required: false, placeholder: 'e.g. If found, please call…', maxLength: 120 },
					{ id: 'contact_number', label: "Owner's Contact Number (optional)", type: 'text', required: false, placeholder: 'e.g. 0400 000 000', maxLength: 40 },
					{ id: 'instructions', label: 'Additional Instructions (optional)', type: 'textarea', required: false, placeholder: 'Any extra details for our engraving team…', maxLength: 500 },
				],
			},
		],
	},

	'wooden-tag': {
		title: 'Custom Wooden Pet Name Tag',
		eyebrow: 'Personalised Wooden Tags',
		subtitle: 'Hand-crafted natural timber tag, engraved with your pet\'s details.',
		priceLabel: 'A$25.00',
		priceCents: 2500,
		refPrefix: 'PB-WOOD',
		productId: 'prod_01M77WT749KFAW02TFYAQC3G4E',
		image: WOODEN_IMG,
		intro:
			'Design your personalised wooden pet name tag. Each tag is hand-crafted from natural timber and engraved to order with your pet\'s details.',
		steps: [
			{
				shortTitle: 'Design',
				title: 'Step 1 — Explore Your Wooden Tag',
				explore:
					'<p>Each wooden tag is crafted from premium natural timber and laser-engraved with your pet\'s details for a warm, organic finish.</p><ul><li>Premium hand-finished timber</li><li>Precision laser engraving</li><li>Lightweight & comfortable for everyday wear</li><li>Sealed to resist everyday moisture</li></ul>',
			},
			{
				shortTitle: 'Personalise',
				title: 'Step 2 — Personalise Your Tag',
				intro: 'Enter the details to engrave on your wooden tag. Front-side text is required; back-side text is optional.',
				fields: [
					{ id: 'pet_name', label: "Pet's Name", type: 'text', required: true, placeholder: 'e.g. Panther', maxLength: 60 },
					{ id: 'front_text', label: 'Front-side text', type: 'text', required: true, placeholder: 'e.g. Panther', maxLength: 80 },
					{ id: 'back_text', label: 'Back-side text (optional)', type: 'text', required: false, placeholder: 'e.g. If found, please call…', maxLength: 120 },
					{ id: 'contact_number', label: "Owner's Contact Number (optional)", type: 'text', required: false, placeholder: 'e.g. 0400 000 000', maxLength: 40 },
					{ id: 'instructions', label: 'Additional Instructions (optional)', type: 'textarea', required: false, placeholder: 'Any extra details for our team…', maxLength: 500 },
				],
			},
		],
	},

	'gift-pack': {
		title: 'Pet Lover Gift Pack',
		eyebrow: 'Curated Gift Packs',
		subtitle: 'A thoughtfully curated gift pack for pet lovers.',
		priceLabel: 'A$70.00',
		priceCents: 7000,
		refPrefix: 'PB-GIFT',
		productId: 'prod_01M77X44M3WBEJJ4ZZ4TBWW0A8',
		image: GIFT_PACK_IMG,
		intro:
			'Build a thoughtful Pet Lover Gift Pack. Add a personal message and optional personalised message card, then review your gift before placing your order request.',
		steps: [
			{
				shortTitle: 'Explore',
				title: 'Step 1 — Explore Your Gift Pack',
				explore:
					'<p>The Pet Lover Gift Pack brings together a curated selection of Pet Bunting favourites, beautifully presented for the pet lover in your life.</p><ul><li>Curated selection of Pet Bunting pieces</li><li>Elegant gift presentation</li><li>Curated selection of Pet Bunting pieces at a fixed price of A$70.00</li></ul>',
			},
			{
				shortTitle: 'Personalise',
				title: 'Step 2 — Personalise Your Gift',
				intro: 'Add an optional recipient, pet name and gift message to make it extra special.',
				fields: [
					{ id: 'recipient_name', label: "Recipient's Name (optional)", type: 'text', required: false, placeholder: 'e.g. Sarah', maxLength: 60 },
					{ id: 'pet_name', label: "Pet's Name (optional)", type: 'text', required: false, placeholder: 'e.g. Baxter', maxLength: 60 },
					{ id: 'gift_message', label: 'Gift Message (optional)', type: 'textarea', required: false, placeholder: 'A note to include with the gift…', maxLength: 500 },
					{ id: 'add_message_card', label: 'Add a Personalised Message Card (+A$25.00)', type: 'checkbox', helper: 'Adds a printed personalised message card to your gift pack.' },
					{ id: 'instructions', label: 'Special Instructions (optional)', type: 'textarea', required: false, placeholder: 'Any preferences or notes for our team…', maxLength: 500 },
				],
			},
		],
	},

	'message-card': {
		title: 'Personalised Message Card',
		eyebrow: 'Printed Message Cards',
		subtitle: 'A beautifully printed card carrying your personal message.',
		priceLabel: 'A$25.00',
		priceCents: 2500,
		refPrefix: 'PB-CARD',
		productId: 'prod_01M77WT7M4XEQ1V3G7MDPV4SPE',
		image: MESSAGE_CARD_IMG,
		intro:
			'Create a personalised message card. Write your special message, preview it, and confirm your order. Your exact message is printed on the card.',
		steps: [
			{
				shortTitle: 'Design',
				title: 'Step 1 — Choose Your Message Card',
				explore:
					'<p>Our Personalised Message Card is carefully printed with your own words — a thoughtful addition to any gift or a keepsake in its own right.</p><ul><li>Printed with your exact personal message</li><li>Premium card stock</li><li>Perfect alongside a gift or order</li></ul>',
			},
			{
				shortTitle: 'Message',
				title: 'Step 2 — Write Your Special Message',
				intro: 'Write the message you would like printed on your card. Your exact text is saved and printed verbatim.',
				fields: [
					{ id: 'message', label: 'Write Your Special Message', type: 'textarea', required: true, placeholder: 'Write your personal message here. We will carefully print your message on your personalised card.', maxLength: 1000 },
					{ id: 'to_name', label: 'To (Recipient\'s Name)', type: 'text', required: false, placeholder: 'e.g. Sarah', maxLength: 60 },
					{ id: 'from_name', label: 'From (Sender\'s Name)', type: 'text', required: false, placeholder: 'e.g. James', maxLength: 60 },
					{ id: 'instructions', label: 'Additional Instructions (optional)', type: 'textarea', required: false, placeholder: 'Any extra details for our team…', maxLength: 500 },
				],
			},
		],
	},

	'luxury-gift-box': {
		title: 'Luxury Gift Box',
		eyebrow: 'Premium Gift Boxes',
		subtitle: 'An elegant luxury gift box, presented to impress.',
		priceLabel: 'A$150.00',
		priceCents: 15000,
		refPrefix: 'PB-LUX',
		productId: 'prod_01M77WT7TS5E3V0XM6BEVNSMMK',
		image: LUXURY_BOX_IMG,
		intro:
			'Order our Luxury Gift Box. Add a personal message and optional personalised message card, then review your gift before placing your order request.',
		steps: [
			{
				shortTitle: 'Explore',
				title: 'Step 1 — Explore the Luxury Gift Box',
				explore:
					'<p>Our Luxury Gift Box is presented in elegant packaging — a premium gifting experience for the pet lover in your life.</p><ul><li>Elegant luxury presentation</li><li>Premium gifting experience</li><li>Personalise with an optional message card</li></ul>',
			},
			{
				shortTitle: 'Personalise',
				title: 'Step 2 — Add Personalisation',
				intro: 'Add an optional recipient, gift message and special instructions to make it extra special.',
				fields: [
					{ id: 'recipient_name', label: "Recipient's Name (optional)", type: 'text', required: false, placeholder: 'e.g. Sarah', maxLength: 60 },
					{ id: 'gift_message', label: 'Gift Message (optional)', type: 'textarea', required: false, placeholder: 'A note to include with the gift…', maxLength: 500 },
					{ id: 'add_message_card', label: 'Add a Personalised Message Card (+A$25.00)', type: 'checkbox', helper: 'Adds a printed personalised message card to your luxury gift box.' },
					{ id: 'instructions', label: 'Special Instructions (optional)', type: 'textarea', required: false, placeholder: 'Any preferences or notes for our team…', maxLength: 500 },
				],
			},
		],
	},
};
