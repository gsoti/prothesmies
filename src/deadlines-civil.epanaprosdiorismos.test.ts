import { describe, expect, it } from 'vitest';
import { CivilDeadlineCode, getCivilDeadlines } from './index.js';
import { formatCivilDeadlines } from './test-helpers/formatCivilDeadlines.js';

const caseDetails = {
    diadikasia: 'ΑΝΑΚΟΠΕΣ',
    eidos: 'ΑΙΤΗΣΗ ΕΠΑΝΑΠΡΟΣΔΙΟΡΙΣΜΟΥ Ν.5221/2025',
};

describe('civil rescheduling deadlines', () => {
    it('calculates all ten deadlines for the spreadsheet filing date', () => {
        const { deadlines, status } = getCivilDeadlines({
            ...caseDetails,
            imerominia_katathesis: '2026-11-23',
        });

        expect(status).toBe('success');
        const calculated = deadlines.filter(deadline => deadline.calculation !== null);
        expect(calculated).toHaveLength(10);
        expect(calculated.find(deadline => deadline.type === CivilDeadlineCode.epidosi)?.date)
            .toBe('2026-12-23');
        expect(calculated.every(deadline =>
            deadline.nomothesia.length === 0 && deadline.formattedNomothesia.length === 0
        )).toBe(true);
        expect(formatCivilDeadlines(deadlines).replace(/[ \t]+$/gm, '')).toMatchInlineSnapshot(`
          "2026-11-23 - Κατάθεση
          2026-12-23 - Επίδοση                     30 ημέρες μετά katathesi
          2026-12-23 - Πρόσθετοι λόγοι             30 ημέρες μετά katathesi
          2027-01-04 - Ανάρτηση εκθέσεων επίδοσης  10 ημέρες μετά epidosi [skipped: 2027-01-02, 2027-01-03]
          2027-01-22 - Προσεπίκληση / Ανακοίνωση   60 ημέρες μετά katathesi
          2027-03-23 - Προτάσεις & Αποδεικτικά     90 ημέρες μετά epidosi
          2027-03-23 - Παρέμβαση                   0 ημέρες μετά protaseis
          2027-04-07 - Προσθήκη – αντίκρουση       15 ημέρες μετά protaseis
          2027-04-07 - Κλείσιμο φακέλου            0 ημέρες μετά prosthiki
          2027-04-22 - Ορισμός δικαστή             15 ημέρες μετά kleisimo_fakelou
          2027-05-24 - Προσδιορισμός δικασίμου     30 ημέρες μετά orismos_dikasti_synthesis [skipped: 2027-05-22, 2027-05-23]"
        `);
    });

    it('starts dependent deadlines from the adjusted service deadline', () => {
        const { deadlines } = getCivilDeadlines({
            ...caseDetails,
            imerominia_katathesis: '2026-11-26',
        });

        const upload = deadlines.find(deadline => deadline.type === CivilDeadlineCode.anartisi_ektheseon_epidosis);
        expect(upload?.calculation?.logic.start).toBe('2026-12-28');
        expect(upload?.date).toBe('2027-01-07');
    });

    it('applies the civil summer suspension', () => {
        const { deadlines } = getCivilDeadlines({
            ...caseDetails,
            imerominia_katathesis: '2026-07-20',
        });

        const service = deadlines.find(deadline => deadline.type === CivilDeadlineCode.epidosi);
        expect(service?.calculation?.paused).toHaveLength(31);
        expect(service?.date).toBe('2026-09-21');
    });
});
