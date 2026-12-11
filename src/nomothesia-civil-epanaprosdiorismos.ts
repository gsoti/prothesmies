import { CivilDeadlineCode, Nomothesia } from './types.js';

export const LAW5221_2025_AS_AMENDED_BY_5326_2026 = {
    articles: {
        133: {
            // ΦΕΚ Α΄ 125/04.08.2026, σελ. 7308.
            name: 'Άρθρο 133 παρ. 1 και 5 ν. 5221/2025, όπως διαμορφώθηκε με το άρθρο 60 παρ. 3 ν. 5326/2026',
            1: '1. Η αίτηση μαζί με την πράξη κατάθεσης κοινοποιούνται προς τον ανακόπτοντα και τους λοιπούς διαδίκους της παρ. 2 του άρθρου 131 με ηλεκτρονικά μέσα, μέσω της ηλεκτρονικής πλατφόρμας.',
            5: '5. Εφόσον η αίτηση επαναπροσδιορισμού δεν έχει κοινοποιηθεί με ηλεκτρονικά μέσα ή σύμφωνα με τα άρθρα 122 έως 143 του Κώδικα Πολιτικής Δικονομίας μέσα σε προθεσμία τριάντα (30) ημερών από την κατάθεσή της, λογίζεται ως μηδέποτε ασκηθείσα.',
        },
    },
} as const;

export function getCivilEpanaprosdiorismosNomothesia(code: CivilDeadlineCode): Nomothesia[] {
    if (code !== CivilDeadlineCode.epidosi) {
        return [];
    }

    const article133 = LAW5221_2025_AS_AMENDED_BY_5326_2026.articles[133];
    return [{
        article: article133.name,
        text: [article133[1], article133[5]].join('\n\n'),
        highlighted: ['μέσα σε προθεσμία τριάντα (30) ημερών από την κατάθεσή της'],
    }];
}
