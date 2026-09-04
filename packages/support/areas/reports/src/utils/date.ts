/**
 * Normalizes a date into the `YYYY-MM-DD` form the forms library parses, accepting the `MM-DD-YYYY` and
 * `MM/DD/YYYY` orders serialized records use. Returns undefined for a blank value or an order not recognized
 * here, so the field is left empty rather than filled with something the form cannot read.
 *
 * This conversion matters: a date the form cannot parse is displayed verbatim and silently passes its date
 * range rules, so an unconverted date would look valid while being wrong.
 */
export function toIsoDate(value: string | undefined): string | undefined {
    const trimmed = value?.trim();

    if (!trimmed) {
        return undefined;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        return trimmed;
    }

    const monthFirst = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(trimmed);

    return monthFirst ? `${monthFirst[3]}-${monthFirst[1]}-${monthFirst[2]}` : undefined;
}
