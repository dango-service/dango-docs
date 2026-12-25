import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://dango-service.github.io',
	base: '/dango-docs',
	integrations: [
		starlight({
			title: 'Dango',
			description:
				'Documentation for Dango (universal media sync daemon), Kodango (KOReader plugin and CBZ/EPUB metadata CLI), and mpv-dango (local mpv video scrobbler).',
			customCss: ['./src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/dango-service/dango',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/dango-service/dango-docs/edit/main/src/content/docs/',
			},
			sidebar: [
				{
					label: 'Installation',
					items: [
						{ label: 'Docker & Setup', slug: 'dango/installation' },
						{ label: 'Overview & Architecture', slug: 'dango/architecture' },
					],
				},
				{
					label: 'Configuration',
					items: [
						{ label: 'Step-by-Step Setup', slug: 'dango/configuration' },
						{ label: 'Sources & Trackers', slug: 'dango/sources-and-trackers' },
						{ label: 'Reverse Proxy & Base Path', slug: 'dango/reverse-proxy' },
						{ label: 'Settings & Sync Rules', slug: 'dango/settings' },
					],
				},
				{
					label: 'Dango Engine',
					items: [
						{ label: 'Overrides & AniBridge v3', slug: 'dango/overrides' },
						{ label: 'Auto-Trakt & Backfill', slug: 'dango/auto-trakt' },
						{ label: 'Backups, Logs & Updates', slug: 'dango/operations' },
						{ label: 'API & Scrobble Reference', slug: 'dango/api' },
						{ label: 'Limitations & Quirks', slug: 'dango/limitations' },
					],
				},
				{
					label: 'Kodango',
					items: [
						{ label: 'KOReader Plugin', slug: 'kodango/plugin' },
						{ label: 'CLI (CBZ / EPUB / Sidecar)', slug: 'kodango/cli' },
						{ label: 'Exclusions & ID Priority', slug: 'kodango/exclusions-and-ids' },
					],
				},
				{
					label: 'mpv-dango',
					items: [{ label: 'mpv Video Scrobbler', slug: 'mpv-dango' }],
				},
				{
					label: 'Support',
					items: [{ label: 'Troubleshooting', slug: 'troubleshooting' }],
				},
			],
		}),
	],
});
