import { describe, expect, it } from "vitest";

import { composeMessage } from "../src/compose-message";
import { createTransition, issuedAt } from "./records";

/** A crash report's identity, as its records carry it. */
const crashReport = { id: "report-2", name: "Demo Crash Report", reportNumber: "2600001", revision: 2, version: "2026.10" };

describe("composeMessage", () => {
    it("posts a citation issued, by its number and who issued it", () => {
        expect(composeMessage(createTransition())).toEqual({ at: issuedAt, recordId: "record-1", text: "Demo Citation DC-2026-0001 issued by Sergeant Rivera" });
    });

    it("posts a crash report submitted for review", () => {
        const submitted = createTransition({ form: crashReport, title: "Submit for review", transition: "submit" });

        expect(composeMessage(submitted)?.text).toBe("Demo Crash Report 2600001 submitted for review by Sergeant Rivera");
    });

    it("names a transition it has no words for by what its workflow calls it, else by its own name", () => {
        expect(composeMessage(createTransition({ form: crashReport, title: "Approve", transition: "approve" }))?.text).toBe("Demo Crash Report 2600001: Approve by Sergeant Rivera");
        expect(composeMessage(createTransition({ form: crashReport, title: undefined, transition: "approve" }))?.text).toBe("Demo Crash Report 2600001: approve by Sergeant Rivera");
        // even one named as something every object has
        expect(composeMessage(createTransition({ title: undefined, transition: "toString" }))?.text).toBe("Demo Citation DC-2026-0001: toString by Sergeant Rivera");
    });

    it("says a report has no number yet, names someone without a rank by their name, and no one when the record names nobody", () => {
        const unnumbered = { id: "report-1", name: "Demo Citation", revision: 2, version: "1.0" };

        expect(composeMessage(createTransition({ form: unnumbered }))?.text).toBe("Demo Citation (unnumbered) issued by Sergeant Rivera");
        expect(composeMessage(createTransition({ by: { id: "fry", name: "Fry" } }))?.text).toBe("Demo Citation DC-2026-0001 issued by Fry");
        expect(composeMessage(createTransition({ by: undefined }))?.text).toBe("Demo Citation DC-2026-0001 issued");
    });

    it("leaves the transition's note out, since someone typed it", () => {
        const noted = createTransition({ note: "Spoke with Dana Whitfield at the scene" });

        expect(composeMessage(noted)).toEqual(composeMessage(createTransition()));
    });

    it("passes over any other record, and anything that isn't a transition's record", () => {
        expect(composeMessage(createTransition({ kind: "saved" }))).toBeUndefined();
        expect(composeMessage(createTransition({ transition: undefined }))).toBeUndefined();
        expect(composeMessage({ records: [] })).toBeUndefined();
        expect(composeMessage(null)).toBeUndefined();
    });
});
