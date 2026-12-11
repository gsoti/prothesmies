import { CivilDeadlineCode, Nomothesia } from "./types.js";
import { getCivilFormattedNomothesiaPost2026, getCivilNomothesiaPost2026 } from "./nomothesia-civil-post2026.js";
import { getCivilFormattedNomothesiaPre2026, getCivilNomothesiaPre2026 } from "./nomothesia-civil-pre2026.js";
import { getCivilEpanaprosdiorismosNomothesia } from "./nomothesia-civil-epanaprosdiorismos.js";

export type CivilNomothesiaVariant = "taktiki" | "mikrodiafores" | "eidikes" | "epanaprosdiorismos";

export function getCivilNomothesia(
    code: CivilDeadlineCode,
    opts?: { isPost2026?: boolean; variant?: CivilNomothesiaVariant }
): string[] | null {
    if (opts?.variant === "epanaprosdiorismos") {
        return getCivilEpanaprosdiorismosNomothesia(code).map(({ article }) => article);
    }
    if (opts?.isPost2026) {
        return getCivilNomothesiaPost2026(code, { variant: opts?.variant });
    }
    return getCivilNomothesiaPre2026(code, { variant: opts?.variant });
}

export function getCivilFormattedNomothesia(
    code: CivilDeadlineCode,
    opts?: { exoteriko?: boolean; isPost2026?: boolean; variant?: CivilNomothesiaVariant }
): Nomothesia[] {
    if (opts?.variant === "epanaprosdiorismos") {
        return getCivilEpanaprosdiorismosNomothesia(code);
    }
    if (opts?.isPost2026) {
        return getCivilFormattedNomothesiaPost2026(code, { 
            exoteriko: opts?.exoteriko, 
            variant: opts?.variant 
        });
    }

    return getCivilFormattedNomothesiaPre2026(code, {
        exoteriko: opts?.exoteriko,
        variant: opts?.variant,
    });
}
