/** Turns a heading into an ID, e.g. "Bachelor's of Computer Science" into "bachelors-of-computer-science". */
export const slug = (text: string) =>
	text
		.toLowerCase()
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
