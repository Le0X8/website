import { json } from '@sveltejs/kit';

export const GET = () =>
	json(
		{ 'm.homeserver': { base_url: 'https://matrix.le0x8.com' } },
		{ headers: { 'Access-Control-Allow-Origin': '*' } }
	);
