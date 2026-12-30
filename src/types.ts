export enum AdminDeadlineCode {
    apopseis_fakelos_dioikisis = "apopseis_fakelos_dioikisis",
    anakoinosi_dikis = "anakoinosi_dikis",
    prostheti_logoi = "prostheti_logoi",
    prosepiklisi_omodikon = "prosepiklisi_omodikon",
    fakelos_symvivastikou = "fakelos_symvivastikou",
    paremvasi = "paremvasi",
    aitisi_martyra = "aitisi_martyra",
    ypomnima = "ypomnima",
    ypomnima_antikrousis = "ypomnima_antikrousis",
    dikografo_omodikon = "dikografo_omodikon",
    dilosi_nomim_apodeiktika = "dilosi_nomim_apodeiktika",
    paravolo = "paravolo",
    dikastiko_ensimo = "dikastiko_ensimo",
    dikasimos = "dikasimos",
    first_sizitisi = "first_sizitisi"
}

export enum CivilDeadlineCode {
    katathesi = "katathesi",
    dikasimos = "dikasimos",
    epidosi = "epidosi",
    paremvasi = "paremvasi",
    paremvasiProsek = "paremvasiProsek",
    protaseis = "protaseis",
    proskomidi = "proskomidi",
    prosthiki = "prosthiki",
    opsigeneis = "opsigeneis",
    opsigeneisAntikrousi = "opsigeneisAntikrousi",
    prosthikiAntikrousiNeoiIsxyrismoi = "prosthikiAntikrousiNeoiIsxyrismoi",
    orismos_dikasti_synthesis = "orismos_dikasti_synthesis",
    antikrousiMetaTiSyzitisi = "antikrousiMetaTiSyzitisi",
    ekdosi_diataxis_dikasti = "ekdosi_diataxis_dikasti",
    aitisi_meta_apo_aparadekto = "aitisi_meta_apo_aparadekto",
    prosthetoi_logoi_anakopis = "prosthetoi_logoi_anakopis",
    prosepiklisi_anakoinosi_dikis = "prosepiklisi_anakoinosi_dikis",
    anartisi_ektheseon_epidosis = "anartisi_ektheseon_epidosis",
    kleisimo_fakelou = "kleisimo_fakelou",
    prosdiorismos_dikasimou = "prosdiorismos_dikasimou",
    proskomidiParemv = "proskomidiParemv",
    prosthikiParemv = "prosthikiParemv"
}

export enum CourtType {
    DP_DE = "DP/DE"
}

export enum ProcedureType {
    DIAFORA_OUSIAS = "DIAFORA_OUSIAS"
}

export enum DayCount {
    CALENDAR = "CALENDAR",
    FULL = "FULL",
    WORKING = "WORKING"
}

export enum ReferencePoint {
    DIKASIMOS = "DIKASIMOS",
    ORISMOS_EISIGITI = "ORISMOS_EISIGITI",
    LIXI_YPOMNIMATOS = "LIXI_YPOMNIMATOS"
}

export enum Direction {
    BEFORE = "BEFORE",
    AFTER = "AFTER",
    UNTIL = "UNTIL"
}

export enum CivilAnchorType {
    IMEROMINIA_KATATHESIS = "imerominia_katathesis",
    LIXI_EPIDOSIS_AGOGIS = "epidosi",
    LIXI_PROTASEON = "protaseis",
    LIXI_PROSTHIKIS_ANTIKROUSIS = "prosthiki",
    LIXI_PROSKOMIDIS_PAREMVASIS = "proskomidiParemv",
    DIKASIMOS = "dikasimos",
    ORISMOS_DIKASTI = "orismos_dikasti",
    KLEISIMO_FAKELOU = "kleisimo_fakelou",
    LIXI_ORISMOU_DIKASTI = "orismos_dikasti_synthesis",
    EKDOSI_DIATAXIS = "ekdosi_diataxis"
}

export interface DateCalculation {
    date: string;
    paused: string[];
    skipped: string[];
    logic: {
        days: number;
        day_count: DayCount;
        when: 'before' | 'after';
        reference: string;
        start: string;
        name: string;
    }
}

export interface Deadline {
    name: string;
    shortName: string;
    type: AdminDeadlineCode | CivilDeadlineCode;
    date: string;
    nomothesia: string[];
    formattedNomothesia: Nomothesia[];
    calculation: DateCalculation | null;
    missingAnchor?: CivilAnchorType;
}

export interface NomothesiaCore {
    article: string;
    text: string;
}

export interface Nomothesia extends NomothesiaCore {
    highlighted: string[];
}

export interface DeadlineRule {
    court_type: string;
    procedure_type: string;
    deadline_name: string;
    short_name: string;
    deadline_code: string;
    days: number;
    day_count: DayCount;
    reference_point: ReferencePoint;
    direction: Direction;
    legislation: string | null;
    notification_days: number | null;
    parent_deadline_code: string | null;
    notes: string | null;
}

export interface GetAdminDeadlinesInput {
    court: string;
    katigoria: string;
    dikasimos: string; // ISO date format (YYYY-MM-DD)
    first_sizitisi?: string | null; // First hearing date, when available
    syntmisi?: boolean; // Whether deadlines are shortened
}

export type AdminDeadlineNotSupportedReason =
    | 'unknown_court'
    | 'ste'
    | 'unsupported_category';

export type AdminDeadlinesResult =
    | { status: 'success'; deadlines: Deadline[] }
    | {
        status: 'not_supported';
        reason: AdminDeadlineNotSupportedReason;
        deadlines: [];
    };

/** @deprecated Use GetAdminDeadlinesInput. */
export type GetDeadlinesInput = GetAdminDeadlinesInput;

export interface GetCivilDeadlinesInput {
    imerominia_katathesis: string; // ISO date format (YYYY-MM-DD)
    diadikasia: string;
    eidos: string;
    apotelesma?: string;
    dimosio?: boolean;
    exoteriko?: boolean;
    dikasimos?: string; // ISO date format (YYYY-MM-DD), used for pre-2026 deadlines
}

export interface CivilDeadlinesResult {
    deadlines: Deadline[];
    status: 'success' | 'not_supported';
}

export interface CivilDeadlineRule {
    deadline_name: string;
    short_name: string;
    deadline_code: CivilDeadlineCode;
    days: number;
    day_count: DayCount;
    direction: Direction;
    legislation: string;
    anchor_type: CivilAnchorType;
}
