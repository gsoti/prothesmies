import { describe, expect, it } from 'vitest';
import { AdminDeadlineCode } from '../src/types.js';
import { getAdminDeadlines } from '../src/deadlines-admin.js';

const input = {
    court: 'dprotodikeioath',
    katigoria: 'Αγωγή',
    dikasimos: '2026-10-12',
};

describe('administrative first hearing', () => {
    it('returns the first hearing anchor and calculates from it', () => {
        const result = getAdminDeadlines({ ...input, first_sizitisi: '2026-09-10' });
        const baseline = getAdminDeadlines({ ...input, dikasimos: '2026-09-10' });
        expect(result.status).toBe('success');
        expect(result.deadlines.find(d => d.type === AdminDeadlineCode.first_sizitisi))
            .toMatchObject({ date: '2026-09-10', calculation: null });
        expect(result.deadlines.filter(d => d.type !== AdminDeadlineCode.first_sizitisi)
            .map(d => d.date)).toEqual(baseline.deadlines.map(d => d.date));
    });
    it('uses dikasimos and omits the first hearing anchor when dates match', () => {
        expect(getAdminDeadlines({ ...input, first_sizitisi: input.dikasimos }))
            .toEqual(getAdminDeadlines(input));
    });
    it('keeps existing behavior when the first hearing is absent', () => {
        expect(getAdminDeadlines({ ...input, first_sizitisi: null })).toEqual(getAdminDeadlines(input));
    });
    it('rejects invalid first hearing dates', () => {
        expect(() => getAdminDeadlines({ ...input, first_sizitisi: '2026-02-30' })).toThrow();
    });
});
