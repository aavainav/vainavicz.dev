/** When the citation in `createTransition` was issued. */
export const issuedAt = Date.UTC(2026, 11, 22, 13, 42);

/** A record as atom.forms' preview sends one when Sergeant Rivera issues Demo Citation DC-2026-0001, every key of it, with the changes given laid over it. */
export function createTransition(changes: Readonly<Record<string, unknown>> = {}): Readonly<Record<string, unknown>> {
    return {
        at: issuedAt,
        by: { agency: "Demo Police Department", badgeId: "4471", id: "rivera", name: "Rivera", rank: "Sergeant" },
        form: { id: "report-1", name: "Demo Citation", reportNumber: "DC-2026-0001", revision: 2, version: "1.0" },
        from: "draft",
        id: "record-1",
        isDiagnostic: false,
        kind: "workflow-transition",
        role: "author",
        title: "Issue",
        to: "issued",
        transition: "issue",
        ...changes
    };
}
