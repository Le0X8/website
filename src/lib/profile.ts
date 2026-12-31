/** The facts that show up in several places: card, sidebar, resume, metadata and link preview. */
export const site = 'https://les.in.ski';
export const name = 'Leonard Lesinski';
export const pronouns = 'he/him';

export const job = {
	title: 'Network Administrator',
	company: 'Knipp',
	legalName: 'Knipp Medien und Kommunikation GmbH'
};

export const study = {
	field: 'Computer Science',
	university: 'TU Dortmund',
	fullName: 'TU Dortmund University'
};

export const jobLine = `${job.title} at ${job.company}`;
export const studyLine = `${study.field} at ${study.university}`;

export const bio = [`studying ${study.field}`, jobLine, 'self-hoster'];

export const description = `${name} studies ${study.field} at ${study.fullName} and works as a ${job.title} at ${job.company}. Resume, projects and contact.`;

export const accounts = {
	matrix: { handle: 'leonard:les.in.ski', href: 'https://matrix.to/#/@leonard:les.in.ski' },
	github: { handle: 'Le0X8', href: 'https://github.com/Le0X8' },
	linkedin: { handle: 'leonard-lesinski', href: 'https://linkedin.com/in/leonard-lesinski' },
	telegram: { handle: 'le0_x8', href: 'https://t.me/le0_x8' }
};
