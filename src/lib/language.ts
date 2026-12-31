/** The imprint is the only German page. */
export const language = (pathname: string) =>
	pathname.startsWith('/legal/imprint') ? 'de-DE' : 'en-US';
