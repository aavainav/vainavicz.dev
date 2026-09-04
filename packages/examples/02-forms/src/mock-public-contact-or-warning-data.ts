import { IPublicContactOrWarningData } from "@forms/public-contact-or-warning";

/**
 * Mock records for exercising `PublicContactOrWarningFormModel.populate()` and `extract()` through the report
 * viewer's data reader. Keyed by the `?record=` query param recognized by `ExampleDataModule`.
 *
 * The `full` record covers every section, so it shows the nature-of-contact, primary-reason and searches
 * checkboxes populating - the parts of the form the old cross-form citation shape had no way to reach. The
 * `minimal` record covers only what the form requires a value for, so it shows a partial record leaving the
 * rest of the fields alone, and shows an unanswered `vehicleYear` being omitted from a save rather than
 * reported as 0.
 *
 * Note the dates: the form parses `YYYY-MM-DD` only, and a value it cannot parse silently skips date
 * validation, so a host mapping a source that uses another order must convert before it gets here.
 */
export const mockPublicContactOrWarningRecords: Record<string, IPublicContactOrWarningData> = {
    full: {
        agencyCity: "Columbia",
        agencyCounty: "RICHLAND",
        agencyName: "South Carolina Police Department",

        personDateOfBirth: "1988-03-14",
        personDriverLicenseNumber: "104938271",
        personFirstName: "James",
        personGender: { value: "M", description: "MALE" },
        personLastName: "Whitfield",
        personLatitude: "34.00071",
        personLicensedState: "SC",
        personLongitude: "-81.03481",
        personMiddleInitial: "R",
        personRace: "W",

        routeNumberOrName: "Gervais St",
        routeType: "US",

        stopCadCallNumber: "CAD2026091",
        stopCounty: "RICHLAND",
        stopDate: "2026-09-01",
        stopTime: "07:37",

        vehicleCmv: false,
        vehicleLicenseNumber: "SC 4471 KD",
        vehicleMake: "Toyota",
        vehicleState: "SC",
        vehicleYear: 2019,

        officerIssuedBy: "A Vainavicz",
        officerRank: "SGT",
        officerScCjaNumber: "0000",

        natureSpeeding: true,

        primaryReasonMovingViolation: true,

        searchesConsentRequestedYes: true,
        searchesConsentGivenYes: true,
        searchesMadeByConsent: true,
        searchesOfDriver: true
    },
    minimal: {
        agencyCounty: "CHARLESTON",
        agencyName: "Charleston Police Department",

        personDateOfBirth: "1995-11-02",
        personDriverLicenseNumber: "220117845",
        personFirstName: "Dana",
        personGender: { value: "F", description: "FEMALE" },
        personLastName: "Okafor",
        personLatitude: "32.77657",
        personLicensedState: "SC",
        personLongitude: "-79.93092",
        personRace: "B",

        routeNumberOrName: "King St",
        routeType: "SC",

        stopCounty: "CHARLESTON",
        stopDate: "2026-09-02",
        stopTime: "16:05",

        vehicleLicenseNumber: "SC 8820 TQ",
        vehicleState: "SC",

        officerIssuedBy: "A Vainavicz",
        officerRank: "SGT",

        natureContactOnly: true,

        primaryReasonMotoristAssistance: true
    }
};
