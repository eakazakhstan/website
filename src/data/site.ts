/**
 * Site-wide settings. Fill in the contact channels before launch —
 * anything left empty is hidden from the site automatically.
 */
export const site = {
	name: 'Effective Altruism Kazakhstan',
	shortName: 'EA Kazakhstan',
	description:
		'A community in Kazakhstan using evidence and careful reasoning to find the best ways to help others, and putting them into practice.',
	url: 'https://eakazakhstan.org', // TODO: confirm production domain

	contact: {
		email: '', // e.g. 'hello@eakazakhstan.org'
		telegram: 'https://t.me/eakazakhstan',
		instagram: 'https://www.instagram.com/eakazakhstan/',
		linkedin: '',
	},

	nav: [
		{ href: '/about/', label: 'What is EA?' },
		{ href: '/events/', label: 'Events' },
		{ href: '/get-involved/', label: 'Get involved' },
	],
} as const;

export const socials = [
	{ key: 'telegram', label: 'Telegram' },
	{ key: 'instagram', label: 'Instagram' },
	{ key: 'linkedin', label: 'LinkedIn' },
] as const;

export const activeSocials = socials
	.map((s) => ({ ...s, href: site.contact[s.key] }))
	.filter((s) => s.href);
