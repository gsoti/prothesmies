import { AdminDeadlineCode, Deadline } from './types.js';

export interface GetElsynDeadlinesInput {
    imerominia_synedriasis: string | null | undefined;
}

/** Return the ELSYN hearing date as the case's dikasimos deadline. */
export function getElsynDeadlines(input: GetElsynDeadlinesInput): Deadline[] {
    const date = input.imerominia_synedriasis;
    if (!date) return [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error('ELSYN hearing date must use YYYY-MM-DD format');
    }
    const parsed = new Date(`${date}T00:00:00.000Z`);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
        throw new Error(`Invalid ELSYN hearing date: ${date}`);
    }

    return [{
        name: 'Δικάσιμος',
        shortName: 'Δικάσιμος',
        type: AdminDeadlineCode.dikasimos,
        date,
        nomothesia: [],
        formattedNomothesia: [],
        calculation: null,
    }];
}
