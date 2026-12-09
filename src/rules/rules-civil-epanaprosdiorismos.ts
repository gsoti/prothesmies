import { CivilAnchorType, CivilDeadlineCode, CivilDeadlineRule, DayCount, Direction } from '../types.js';

const calendarRule = {
    day_count: DayCount.CALENDAR,
    direction: Direction.AFTER,
    legislation: '',
};

export function getCivilEpanaprosdiorismosAnakopisRules(): CivilDeadlineRule[] {
    return [
        {
            ...calendarRule,
            deadline_name: 'Επίδοση αίτησης και πράξης κατάθεσης',
            short_name: 'Επίδοση',
            deadline_code: CivilDeadlineCode.epidosi,
            days: 30,
            anchor_type: CivilAnchorType.IMEROMINIA_KATATHESIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Κατάθεση και επίδοση πρόσθετων λόγων ανακοπής',
            short_name: 'Πρόσθετοι λόγοι',
            deadline_code: CivilDeadlineCode.prosthetoi_logoi_anakopis,
            days: 30,
            anchor_type: CivilAnchorType.IMEROMINIA_KATATHESIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Ανάρτηση εκθέσεων επίδοσης στην πλατφόρμα',
            short_name: 'Ανάρτηση εκθέσεων επίδοσης',
            deadline_code: CivilDeadlineCode.anartisi_ektheseon_epidosis,
            days: 10,
            anchor_type: CivilAnchorType.LIXI_EPIDOSIS_AGOGIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Προσεπίκληση ή ανακοίνωση δίκης',
            short_name: 'Προσεπίκληση / Ανακοίνωση',
            deadline_code: CivilDeadlineCode.prosepiklisi_anakoinosi_dikis,
            days: 60,
            anchor_type: CivilAnchorType.IMEROMINIA_KATATHESIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Κατάθεση προτάσεων, αποδεικτικών μέσων και διαδικαστικών εγγράφων',
            short_name: 'Προτάσεις & Αποδεικτικά',
            deadline_code: CivilDeadlineCode.protaseis,
            days: 90,
            anchor_type: CivilAnchorType.LIXI_EPIDOSIS_AGOGIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Άσκηση παρέμβασης με τις προτάσεις',
            short_name: 'Παρέμβαση',
            deadline_code: CivilDeadlineCode.paremvasi,
            days: 0,
            anchor_type: CivilAnchorType.LIXI_PROTASEON,
        },
        {
            ...calendarRule,
            deadline_name: 'Κατάθεση προσθήκης – αντίκρουσης',
            short_name: 'Προσθήκη – αντίκρουση',
            deadline_code: CivilDeadlineCode.prosthiki,
            days: 15,
            anchor_type: CivilAnchorType.LIXI_PROTASEON,
        },
        {
            ...calendarRule,
            deadline_name: 'Κλείσιμο φακέλου δικογραφίας',
            short_name: 'Κλείσιμο φακέλου',
            deadline_code: CivilDeadlineCode.kleisimo_fakelou,
            days: 0,
            anchor_type: CivilAnchorType.LIXI_PROSTHIKIS_ANTIKROUSIS,
        },
        {
            ...calendarRule,
            deadline_name: 'Ορισμός δικαστή από το δικαστήριο',
            short_name: 'Ορισμός δικαστή',
            deadline_code: CivilDeadlineCode.orismos_dikasti_synthesis,
            days: 15,
            anchor_type: CivilAnchorType.KLEISIMO_FAKELOU,
        },
        {
            ...calendarRule,
            deadline_name: 'Προσδιορισμός δικασίμου από το δικαστήριο',
            short_name: 'Προσδιορισμός δικασίμου',
            deadline_code: CivilDeadlineCode.prosdiorismos_dikasimou,
            days: 30,
            anchor_type: CivilAnchorType.LIXI_ORISMOU_DIKASTI,
        },
    ];
}
