import { readFileSync, writeFileSync } from 'node:fs';

const header = readFileSync('header.txt', 'utf8');
const socials = [
	['\x1b[48;5;237m\x1b[97m 󰊤 \x1b[0m\x1b[38;5;237m▌', 'https://github.com/Le0X8', 'Le0X8'],
	[
		'\x1b[107m\x1b[34m 󰌻 \x1b[0m\x1b[97m▌',
		'https://www.linkedin.com/in/leonard-lesinski-6a60a91b4',
		'Leonard-Lesinski\x1b[90m-6a60a91b4'
	],
	['\x1b[46m\x1b[97m 󰕄 \x1b[0m\x1b[36m▌', 'https://x.com/Le0_X8', 'Le0_X8'],
	['\x1b[48;5;197m\x1b[97m 󰋾 \x1b[0m\x1b[38;5;197m▌', 'https://instagram.com/Le0_X8', 'Le0_X8'],
	['\x1b[48;5;32m\x1b[97m  \x1b[0m\x1b[38;5;32m▌', 'https://t.me/Le0_X8', 'Le0_X8'],
	[
		'\x1b[48;5;135m\x1b[97m 󰫑 \x1b[0m\x1b[38;5;135m▌',
		'https://gruene.social/@Le0_X8',
		'Le0_X8\x1b[90m@gruene.social'
	]
];
const icons = [
	['\x1b[41m\x1b[97m  \x1b[0m\x1b[31m▌', 'North Rhine-Westphalia\x1b[90m, Germany'],
	['\x1b[42m\x1b[97m  \x1b[0m\x1b[32m▌', 'Computer Science \x1b[90m@ TU Dortmund'],
	['\x1b[44m\x1b[97m  \x1b[0m\x1b[34m▌', 'NOC \x1b[90m@ Knipp'],
	['\x1b[43m\x1b[30m  \x1b[0m\x1b[33m▌', 'Jan 01 2000, 00:00 \x1b[90mCEST']
];
const button = ['Contact me', 'mailto:leonard@lesinski.cc'];
/** @type [string, [string, string, string][]][] */
const cards = [
	[
		'Projects',
		[
			['donald.org', 'https://donald.org/', 'club website'],
			['Mathetower bot', 'https://github.com/Le0X8/mathetower-bot', 'Discord bot'],
			['dh library', 'https://crates.io/crates/dh', 'parse binary data']
		]
	],
	[
		'Contributions',
		[
			['acnl-editor', 'https://github.com/marcrobledo/acnl-editor/pull/106', 'savegame editor'],
			['rustfmt-check', 'https://github.com/mbrobbel/rustfmt-check/pull/1052', 'GitHub automation'],
			['shadcn-svelte', 'https://github.com/huntabyte/shadcn-svelte/pull/2228', 'UI components']
		]
	],
	[
		'Interests',
		[
			['Binary data files', 'https://en.wikipedia.org/wiki/Binary_file', 'design & parsing'],
			['Automation', 'https://en.wikipedia.org/wiki/Automation', 'do more at once'],
			[
				'Low-level stuff',
				'https://en.wikipedia.org/wiki/Low-level_programming_language',
				'ASM, OS internals, ...'
			]
		]
	]
];
//const footer = 'Does anything render incorrectly? Try curl lesinski.cc/plain\x1b[0m';

const padding = '  ';

let text = header;
/**
 * @param {string} text
 */
function measureTextWidth(text) {
	const escapeSequences = /\x1b\[[0-9;]*m/g;
	const strippedText = text.replace(escapeSequences, '');
	return strippedText.length;
}

text += '\n\n';
text +=
	icons
		.map(([icon, text], i) => {
			const left = `${padding}${icon}\x1b[0m \x1b[97m${text}\x1b[0m`;

			const [socialIcon, url, socialText] = socials[i];
			const right = `\x1b]8;;${url}\x1b\\${socialIcon}\x1b[0m \x1b[97m${socialText}\x1b]8;;\x1b\\\x1b[0m`;

			const center = ' '.repeat(55 - measureTextWidth(left));
			return left + center + right;
		})
		.join('\n') + '\n';

text += `${padding}${' '.repeat(53)}\x1b]8;;${socials[4][1]}\x1b\\${socials[4][0]}\x1b[0m \x1b[97m${socials[4][2]}\x1b]8;;\x1b\\\x1b[0m\n`;
const btn = `\x1b[32m\x1b[42m\x1b[97m ${button[0]} \x1b[0m\x1b[32m\x1b[0m`;
text += `${padding}\x1b]8;;${button[1]}\x1b\\${btn}\x1b]8;;\x1b\\${' '.repeat(53 - measureTextWidth(btn))}\x1b]8;;${socials[5][1]}\x1b\\${socials[5][0]}\x1b[0m \x1b[97m${socials[5][2]}\x1b]8;;\x1b\\\x1b[0m\n`;

const rendered = cards.map(([title, items]) => {
	return [
		'\x1b[38;5;153m╭ \x1b[1m' +
			title +
			'\x1b[0m \x1b[38;5;153m' +
			'─'.repeat(29 - title.length) +
			'╮',
		`\x1b[38;5;153m│${' '.repeat(31)}│`,
		...items
			.map(([itemTitle, url, description]) => {
				const itemText = ` - \x1b]8;;${url}\x1b\\${itemTitle}\x1b]8;;\x1b\\`;
				const paddingLength = 29 - itemTitle.length - 3;

				const descriptionText = `   ${description}`;
				const descriptionPaddingLength = 29 - descriptionText.length;
				return [
					`\x1b[38;5;153m│\x1b[0m ${itemText}${' '.repeat(paddingLength)} \x1b[38;5;153m│`,
					`\x1b[38;5;153m│\x1b[0m \x1b[90m${descriptionText}\x1b[0m${' '.repeat(descriptionPaddingLength)} \x1b[38;5;153m│`,
					`\x1b[38;5;153m│${' '.repeat(31)}│`
				];
			})
			.flat(),
		'\x1b[38;5;153m╰' + '─'.repeat(31) + '╯'
	];
});
text += '\n';
text += rendered[0]
	.map((_, i) => padding + rendered[0][i] + '  ' + rendered[1][i] + '  ' + rendered[2][i])
	.join('\n');

text += '\n\x1b[0m';

const parts = text.replaceAll('\x1b[?25l', '').split('Jan 01 2000, 00:00 \x1b[90mCEST');
writeFileSync('terminal.json', JSON.stringify(parts), 'utf8');
