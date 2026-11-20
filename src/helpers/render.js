// please ignore this file, this is terribly vibecoded

// chafa ~/Pictures/profile/profile.png --size=20x10 > ~/website/src/helpers/profile-kitty.txt

import { readFileSync } from 'node:fs';

const PAD_LEFT = 2; // spaces before the avatar
const GAP = 3; // spaces between avatar and info text

const png = readFileSync('profile.png');
const avatarLines = readFileSync('profile-ansi.txt', 'utf8').trimEnd().split('\n');

// visible width = length without SGR color codes
const visibleWidth = (s) => s.replace(/\x1b\[[0-9;]*m/g, '').length;
const AVATAR_W = Math.max(...avatarLines.map(visibleWidth));
const AVATAR_H = avatarLines.length;

// kitty image sequence: placed at the cursor, cursor doesn't move
function kittyImage(png, cols, rows) {
	const chunks = png.toString('base64').match(/.{1,4096}/g);
	return chunks
		.map((c, i) => {
			const m = i < chunks.length - 1 ? 1 : 0;
			const ctrl = i === 0 ? `a=T,f=100,r=10,C=1,q=2,m=${m}` : `m=${m}`;
			return `\x1b_G${ctrl};${c}\x1b\\`;
		})
		.join('');
}

const IMAGE = kittyImage(png, AVATAR_W, AVATAR_H); // precompute once

function render(infoLines) {
	const left = ' '.repeat(PAD_LEFT);
	//const gap = ' '.repeat(GAP);
	const blank = ' '.repeat(AVATAR_W);
	const height = Math.max(AVATAR_H, infoLines.length);

	const rows = [];
	for (let i = 0; i < height; i++) {
		const avatar = avatarLines[i] ?? blank;
		// pad short avatar lines so the info column stays aligned
		//const fill = ' '.repeat(AVATAR_W - visibleWidth(avatar));
		const image = i === 0 ? IMAGE : ''; // emitted after the left padding, at the avatar's top-left cell
		if (infoLines[i] === '' || infoLines[i] === undefined) {
			rows.push(left + image + avatar);
			continue;
		}
		rows.push(left + image + avatar + '\x1b[0m    ' + (infoLines[i] ?? ''));
	}
	rows.pop();
	return '\n' + rows.join('\n');
}

// header, other stuff is in terminal.js
console.log(
	render([
		'',
		'\x1b[38;5;153m▜▛    ▄▄▄  ▄▄▄ ▗▄▗▄▖  ▄▄▄▖ ▗▄▗▄▖ ▄▄▐▌     ▜▛    ▄▄▄  ▄▄▄▖ ▀ ▗▄▗▄▖  ▄▄▄▖ █  ▄ ▝▘',
		'\x1b[38;5;153m▐▌   ▐▙▄▟▌▐▌ ▐▌ █▘ █  ▄▄▄█  █▘  ▐▌ ▜▌     ▐▌   ▐▙▄▟▌▝▙▄▄  █  █▘ █ ▝▙▄▄  █▄▟▘ ▐▌',
		'\x1b[38;5;153m▟▙▄▟▌▝▙▄▄ ▝▙▄▟▘▗█▖▗█▖▝▙▄▄█▖▗█▖  ▝▙▄▟▙     ▟▙▄▟▌▝▙▄▄ ▗▄▄▟▘ █ ▗█▖▗█▖▗▄▄▟▘ █ ▝▙ ▐▌',
		'',
		'\x1b[90m\x1b[3mhe/him',
		'',
		'',
		'\x1b[1mFullstack Software Developer'
	])
);
