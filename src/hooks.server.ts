import type { Handle } from '@sveltejs/kit';
import { generate } from './helpers/generate';

const CLI_UA = /^(curl|wget|httpie)\b/i;

export const handle: Handle = async ({ event, resolve }) => {
	if (event.url.pathname === '/') {
		const isCli = CLI_UA.test(event.request.headers.get('user-agent') ?? '');

		if (isCli) {
			return new Response(generate(), {
				headers: {
					'content-type': 'text/plain; charset=utf-8',
					'cache-control': 'public, max-age=1',
					vary: 'user-agent'
				}
			});
		}

		const response = await resolve(event);
		response.headers.append('vary', 'user-agent');
		return response;
	}

	return resolve(event);
};
