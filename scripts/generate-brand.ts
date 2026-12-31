/**
 * Generates the favicon, the touch icon and the link preview image (`pnpm generate`).
 *
 * The text is converted to paths, so none of the files depend on an installed font.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { create, type Font } from 'fontkit';
import sharp from 'sharp';
import { bio, name, site } from '../src/lib/profile.ts';

const TEAL_700 = '#00786f';
const ZINC_50 = '#fafafa';
const ZINC_400 = '#9f9fa9';
const ZINC_900 = '#18181b';
const ZINC_950 = '#09090b';

const root = new URL('../', import.meta.url);
const file = (path: string) => new URL(path, root);

const font = create(
	await readFile(
		file('node_modules/@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-normal.woff2')
	)
) as Font;

/** Lays out a line of text and returns its glyphs as one SVG path in font units (y points up). */
const outline = (text: string, weight: number) => {
	const run = font.getVariation({ wght: weight }).layout(text);
	let x = 0;
	const paths = run.glyphs.map((glyph, i) => {
		const path = glyph.path.translate(x + run.positions[i].xOffset, 0).toSVG();
		x += run.positions[i].xAdvance;
		return path;
	});
	return { path: paths.join(''), width: x };
};

/** A line of text with its baseline starting at (x, y). */
const line = (text: string, x: number, y: number, size: number, weight: number, fill: string) => {
	const scale = size / font.unitsPerEm;
	return `<path fill="${fill}" transform="translate(${x} ${y}) scale(${scale} ${-scale})" d="${outline(text, weight).path}"/>`;
};

const favicon = () => {
	const size = 64;
	const initials = name
		.split(' ')
		.map((part) => part[0])
		.join('');
	const { path, width } = outline(initials, 700);
	const scale = (size * 0.78) / width;
	const x = (size - width * scale) / 2;
	const y = (size + font.capHeight * scale) / 2;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><path fill="${TEAL_700}" d="M0 0h${size}v${size}H0z"/><path fill="#fff" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${path}"/></svg>\n`;
};

const preview = async () => {
	const [width, height, panel, photo] = [1200, 630, 510, 390];
	const margin = (panel - photo) / 2;
	const x = panel + 70;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
		<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${ZINC_950}"/><stop offset="1" stop-color="${ZINC_900}"/></linearGradient></defs>
		<path fill="url(#g)" d="M0 0h${width}v${height}H0z"/>
		<path fill="${TEAL_700}" d="M0 0h${panel}v${height}H0z"/>
		${line(name, x, 220, 78, 600, ZINC_50)}
		${bio.map((item, i) => line(`–  ${item}`, x, 300 + i * 50, 36, 400, ZINC_50)).join('')}
		<path fill="${ZINC_400}" fill-opacity=".4" d="M${x} 436h${width - x - 70}v2H${x}z"/>
		${line(new URL(site).host, x, 494, 34, 400, ZINC_400)}
	</svg>`;
	const picture = await sharp(await readFile(file('src/lib/assets/profile.jpg')))
		.rotate()
		.resize(photo, photo)
		.toBuffer();
	return sharp(Buffer.from(svg))
		.composite([{ input: picture, left: margin, top: (height - photo) / 2 }])
		.png({ palette: true, quality: 90, effort: 10 })
		.toBuffer();
};

const icon = favicon();
await writeFile(file('src/lib/assets/favicon.svg'), icon);
await writeFile(
	file('static/apple-touch-icon.png'),
	await sharp(Buffer.from(icon), { density: 300 })
		.resize(180, 180)
		.png({ palette: true })
		.toBuffer()
);
await writeFile(file('static/preview.png'), await preview());
