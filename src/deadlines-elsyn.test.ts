import { describe, expect, it } from 'vitest';
import { AdminDeadlineCode } from './types.js';
import { getElsynDeadlines } from './deadlines-elsyn.js';

describe('getElsynDeadlines', () => {
    it('returns the hearing date as the dikasimos deadline', () => {
        expect(getElsynDeadlines({ imerominia_synedriasis: '2026-07-01' })).toMatchObject([
            {
                name: 'Δικάσιμος',
                shortName: 'Δικάσιμος',
                type: AdminDeadlineCode.dikasimos,
                date: '2026-07-01',
                calculation: null,
            },
        ]);
    });

    it('returns no deadline when the hearing date is missing', () => {
        expect(getElsynDeadlines({ imerominia_synedriasis: null })).toEqual([]);
    });

    it('rejects invalid hearing dates', () => {
        expect(() => getElsynDeadlines({ imerominia_synedriasis: '2026-02-30' })).toThrow(
            'Invalid ELSYN hearing date',
        );
    });
});
