import type { ComponentProps } from 'svelte';
import type ResumeEntry from './components/ResumeEntry.svelte';

type Entry = ComponentProps<typeof ResumeEntry>;

export const experience: Entry[] = [
	{
		title: 'Network Administrator (Working Student)',
		organization: 'Knipp Medien und Kommunikation GmbH, Dortmund',
		period: 'October 2026 – present'
	},
	{
		title: 'System Administration Internship',
		organization: 'ABUS August Bremicker Söhne KG, Wetter (Ruhr)',
		period: 'June 2023'
	},
	{
		title: 'Frontend Development Internship',
		organization: 'IT-Keller GmbH, Hagen',
		period: 'April 2022'
	}
];

export const education: Entry[] = [
	{
		title: "Bachelor's of Computer Science",
		organization: 'Bachelor of Science, TU Dortmund University',
		period: 'October 2025 – present'
	},
	{
		title: 'Abitur',
		organization: 'Geschwister-Scholl-Gymnasium Wetter (Ruhr)',
		period: 'August 2017 – June 2025'
	}
];

export const projects: Entry[] = [
	{
		title: 'donald.org',
		href: 'https://donald.org',
		period: 'March 2024 – present',
		description: 'Development and maintenance of the D.O.N.A.L.D. website.',
		tags: ['TypeScript', 'Svelte', 'SvelteKit', 'TailwindCSS', 'Cloudflare Workers']
	},
	{
		title: 'abi25.party',
		href: 'https://abi25.pages.dev',
		period: 'June 2025',
		description: 'Ticket sales website for my graduating class.',
		tags: ['TypeScript', 'Svelte', 'Stripe Payments API']
	},
	{
		title: 'Spotify Statistics for GitHub Profiles',
		period: 'October 2023 – January 2025',
		description: 'Dynamic graphics for GitHub profile readmes.',
		tags: ['PHP', 'TypeScript', 'Vite', 'SVG', 'Spotify API']
	},
	{
		title: 'Reverse Engineering a Video Game',
		period: 'February 2023 – July 2025',
		description: 'Savegame analysis and documentation of proprietary binary structures.',
		tags: ['Rust', 'Hex Editor']
	},
	{
		title: 'Custom File Archive Format',
		period: 'December 2022 – August 2023',
		description:
			'Design and implementation of a binary file format with compression and encryption.',
		tags: ['JavaScript', 'Node.js', 'Hex Editor', 'Cryptography', 'Data Compression']
	}
];

export const skills = [
	'Rust',
	'JavaScript & TypeScript',
	'C++',
	'Java',
	'Node.js',
	'HTML',
	'CSS',
	'Svelte',
	'Vite & SvelteKit',
	'TailwindCSS',
	'Tauri',
	'Git & GitHub',
	'Docker',
	'nginx',
	'Cloudflare Workers',
	'PostgreSQL',
	'SQLite',
	'Linux (Arch, Debian, Ubuntu)',
	'Windows'
];

export const languages = ['German (native)', 'English (fluent)', 'Polish (basic)'];

export const hobbies = [
	'Programming',
	'Photography',
	'Cycling',
	'Swimming',
	'Climbing',
	'Skiing',
	'Video games'
];
