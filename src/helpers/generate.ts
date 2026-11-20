import parts from './terminal.json';

function isDst(date: Date): boolean {
	const jan = new Date(date.getFullYear(), 0, 1).getTimezoneOffset();
	const jul = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
	const standardOffset = Math.max(jan, jul);
	return date.getTimezoneOffset() < standardOffset;
}

export function generate(): string {
	const date = new Date();

	const d = date
		.toLocaleDateString('en-US', {
			month: 'short',
			day: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
			timeZone: 'Europe/Berlin',
			hour12: false
		})
		.replace(',', '');

	const timeZone = isDst(date) ? 'CEST' : 'CET ';

	return parts.join(d + ' \x1b[90m' + timeZone);
}
