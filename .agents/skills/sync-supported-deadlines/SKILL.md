---
name: sync-supported-deadlines
description: Check the repository's supported case types and deadline rules against docs/supported-deadlines.json, then update that JSON when implementation support has changed.
---

# Sync Supported Deadlines

Keep `docs/supported-deadlines.json` aligned with what the public deadline calculators actually support. Use this skill when asked to audit, refresh, or report the supported deadlines in that file.

## Workflow

1. Read `docs/supported-deadlines.json` and inspect the current selection logic and rule definitions. Start with:
   - `src/deadlines-civil.ts` and `src/rules/rules-civil-*.ts`
   - `src/deadlines-admin.ts` and `src/rules/rules-admin-*.ts`
   - `src/deadlines-elsyn.ts`
   - `src/types.ts` when codes or input variants affect supported output.
2. Derive support from reachable calculator branches and active rule arrays. Do not treat an unused enum value, test-only fixture, or legislation text as a supported calculated deadline.
3. Compare case-type names, date ranges, conditional deadlines, and comments with the JSON. Preserve its structure: each `caseTypes` entry has `id`, `name`, an ordered `deadlines` array of strings, and a free-text `comments` string.
4. If implementation support changed, edit the JSON to reflect the current behavior. Keep the comments as plain prose, and describe meaningful boundaries or conditions such as filing-date cutoffs, hearing/result requirements, external parties, supported court/category limits, and output-only cases.
5. If support did not change, leave the JSON untouched. Do not modify calculator code or legal rules as part of this synchronization task.
6. Validate that the file parses as JSON and that its entries still match the active source rules. Report the changed case types, or state that no update was needed.

## Scope notes

- The JSON is a human-readable inventory of supported output, not a second source of legal rules. The calculator implementation remains authoritative.
- Include anchor outputs such as a hearing date only where the corresponding API returns them as supported case output; distinguish those from calculated procedural deadlines in comments.
- For civil procedures with multiple statutory eras, keep separate entries when the deadline set or support boundary differs by filing date.
