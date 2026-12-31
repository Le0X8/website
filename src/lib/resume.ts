import type { ComponentProps } from 'svelte';
import type ResumeEntry from './components/ResumeEntry.svelte';
import { job, study } from './profile.ts';

type Entry = ComponentProps<typeof ResumeEntry>;

export const experience: Entry[] = [
	{
		id: 'knipp',
		title: `${job.title} (Working Student)`,
		organization: `${job.legalName}, Dortmund`,
		period: 'October 2026 – present',
		description:
			'Maintaining Docker-based systems, building a Proxmox cluster, configuring switches and designing smaller networks.'
	},
	{
		id: 'abus',
		title: 'System Administration Internship',
		organization: 'ABUS August Bremicker Söhne KG, Wetter (Ruhr)',
		period: 'June 2023',
		description: 'Helped to set up computers and servers, and learned the basics of networking.'
	},
	{
		id: 'it-keller',
		title: 'Frontend Development Internship',
		organization: 'IT-Keller GmbH, Hagen',
		period: 'April 2022',
		description: 'Wrote a resume generator in Angular that turns a filled-in form into a website.'
	}
];

export const education: Entry[] = [
	{
		id: 'bachelor',
		title: `Bachelor's in ${study.field}`,
		organization: study.fullName,
		period: 'October 2025 – present'
	},
	{
		id: 'abitur',
		title: 'Abitur (university entrance qualification)',
		organization: 'Geschwister-Scholl-Gymnasium Wetter (Ruhr)',
		period: 'August 2017 – June 2025'
	}
];

/** Sorted by end date. */
export const projects: Entry[] = [
	{
		id: 'donald-org',
		title: 'donald.org',
		href: 'https://donald.org',
		period: 'March 2024 – present',
		description:
			'Development and maintenance of the website of D.O.N.A.L.D., a German donaldist organization.',
		tags: ['TypeScript', 'Svelte', 'SvelteKit', 'TailwindCSS', 'Cloudflare Workers']
	},
	{
		id: 'savegame-analysis',
		title: 'Reverse Engineering a Video Game',
		period: 'February 2023 – July 2025',
		description: 'Savegame analysis and documentation of proprietary binary structures.',
		tags: ['Rust', 'Hex Editor']
	},
	{
		id: 'ticket-reservation',
		title: 'Ticket Reservation Site',
		href: 'https://abi25.pages.dev',
		period: 'June 2025',
		description: 'Sold the tickets for the party of my graduating class.',
		tags: ['TypeScript', 'Svelte', 'Stripe Payments API']
	},
	{
		id: 'spotify-statistics',
		title: 'Spotify Statistics for GitHub Profiles',
		period: 'October 2023 – January 2025',
		description: 'Dynamic graphics for GitHub profile readmes.',
		tags: ['PHP', 'TypeScript', 'Vite', 'SVG', 'Spotify API']
	},
	{
		id: 'archive-format',
		title: 'Custom File Archive Format',
		period: 'December 2022 – August 2023',
		description:
			'Design and implementation of a binary file format with compression and encryption.',
		tags: ['JavaScript', 'Node.js', 'Hex Editor', 'Cryptography', 'Data Compression']
	}
];

export const skills = [
	{ group: 'Programming', tags: ['Rust', 'JavaScript & TypeScript', 'C++', 'Java'] },
	{
		group: 'Web',
		tags: ['HTML', 'CSS', 'TailwindCSS', 'Svelte', 'Vite & SvelteKit', 'Node.js', 'Tauri']
	},
	{ group: 'Databases', tags: ['PostgreSQL', 'SQLite'] },
	{
		group: 'Systems',
		tags: ['Linux (Arch, Debian, Ubuntu)', 'Windows', 'Docker', 'Proxmox', 'nginx']
	},
	{ group: 'Networking', tags: ['Switch Configuration', 'Network Design'] },
	{ group: 'Tools', tags: ['Git & GitHub', 'Cloudflare Workers'] },
	{ group: 'Languages', tags: ['German (native)', 'English (fluent)', 'Polish (basic)'] }
];

export const hobbies = ['Photography', 'Cycling', 'Swimming', 'Climbing', 'Skiing', 'Video games'];
