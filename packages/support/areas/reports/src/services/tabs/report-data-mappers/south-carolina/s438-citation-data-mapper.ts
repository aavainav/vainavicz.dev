import { IFormInstance } from "@api/ethos";
import { FormStatus } from "@forms/core";
import { IS438Data } from "@forms/s438";
import { CodedValue, s438CitationSchema, S438CitationForm } from "@support/workbench";

import { DataMapper, IDataMapper } from "../data-mapper";
import { ReportDataMapResult } from "../types";
import { isNumeric } from "../../../../utils";

/** The identity `@forms/s438` registers with the form catalog. */
const s438Identity = { name: "S438 Citation Form", version: "1.0" };

/** A yes/no answer read off a record, as the pair of checkboxes the form represents it with. */
interface IYesNoAnswer {
    readonly no?: boolean;
    readonly yes?: boolean;
}

/** Maps a South Carolina S438 citation record into the form catalog's data shape. */
export class S438CitationDataMapper extends DataMapper implements IDataMapper {
    map(report: IFormInstance): ReportDataMapResult {
        const parseResult = this.parse<S438CitationForm>(s438CitationSchema, report);

        if (!parseResult.success) {
            return parseResult;
        }

        // the form's contract carries only the fields the form owns and no identity of its own, so the catalog
        // identity and the record's workflow status are stamped on here.
        return {
            success: true,
            data: {
                ...this.mapToFormData(parseResult.data),
                ...s438Identity,
                status: this.readStatus(parseResult.data),
                type: "citation"
            }
        };
    }

    /**
     * Maps the record's parsed data into the data contract `@forms/s438` publishes.
     *
     * Only the fields the form owns are produced; the record's workflow and metadata keys - its agency, tracking
     * numbers, approval and void blocks - have no field on the form and stay with the caller. A key the record
     * does not carry is left undefined so the form keeps its default, which is how the date of violation and
     * ticket number the form stamps on a new citation survive a record that does not carry them.
     *
     * Dates travel as the record writes them rather than being normalized, since the form's date fields are
     * free text with no parsing of their own.
     */
    private mapToFormData(parsed: S438CitationForm): IS438Data {
        const data = parsed.data;

        // one answer on the record, two checkboxes on the form
        const commercialDriverLicense = this.readYesNo(data.cdlLicense);

        // the form carries a single violation; a record citing more than one supplies the first
        const violation = data.violation?.[0];
        const courtAppearanceRequired = this.readYesNo(violation && this.readCodeValue(violation.courtAppearanceRequired));

        return {
            // arresting officer; bail and bond are recorded against the violation rather than the officer
            arrestingOfficerBailDeposited: this.readText(violation?.bailDeposited),
            arrestingOfficerBondAmountRequested: this.readText(violation?.bondAmountRequested),
            arrestingOfficerDateOfArrest: this.readText(data.arrestDate),
            arrestingOfficerName: this.readOfficerName(parsed),
            arrestingOfficerRank: this.readText(data.arrestingOfficerRank),
            arrestingOfficerSccjaOfficerNumber: this.readText(data.arrestingSccjaOfficerNumber),

            // trial court; the record keeps the appearance date and time apart from the court's address
            courtCity: this.readCodeName(data.courtCity),
            courtDateOfTrial: this.readText(data.courtAppearanceDate),
            courtName: this.readCodeName(data.courtName),
            courtState: this.readCodeValue(data.courtState),
            courtStreetAddress: this.readCodeName(data.courtStreetAddress),
            courtTimeOfTrial: this.readText(data.courtAppearanceTime),
            courtZipCode: this.readCodeName(data.courtZipCode),

            // the ticket number is carried by the violation the citation was issued for
            footerTicketNumber: this.readText(violation?.violationTicketNumber),

            // registered owner
            ownerCity: this.readText(data.ownerCity),
            ownerFirstName: this.readText(data.ownerFirstName),
            ownerLastName: this.readText(data.ownerLastName),
            ownerMiddleName: this.readText(data.ownerMiddleName),
            ownerState: this.readCodeValue(data.ownerState),
            ownerStreetAddress: this.readText(data.ownerStreetAddress),
            ownerZipCode: this.readText(data.ownerZipCode),

            // vehicle; the record's `hazmatMaterial` is the form's "Hazardous Materials"
            vehicleAuto: data.auto,
            vehicleBicycle: data.bicycle,
            vehicleCombination: data.combination,
            vehicleCommercialVehicle: data.commercialVehicle,
            vehicleHazardousMaterials: data.hazmatMaterial,
            vehicleLicenseNumber: this.readText(data.vehicleLicenseNumber),
            vehicleLicenseState: this.readCodeValue(data.vehicleState),
            vehicleMake: this.readCodeName(data.vehicleMake),
            vehicleMoped: data.moped,
            vehicleMotorcycle: data.motorcycle,
            vehicleOther: data.other,
            vehiclePedestrian: data.pedestrian,
            vehicleYear: this.readNumber(data.vehicleYear),

            // violation
            violationBloodAlcoholLevel: this.readText(violation?.baLevel),
            violationCourtAppearanceRequiredNo: courtAppearanceRequired.no,
            violationCourtAppearanceRequiredYes: courtAppearanceRequired.yes,
            violationDateOfViolation: this.readText(data.dateOfViolation),
            violationDescription: this.readText(violation?.data.description),
            violationScPoints: this.readNumber(violation?.scPoints),
            violationSectionNumber: this.readText(violation?.data.code),
            violationTimeOfViolation: this.readText(data.timeOfViolation),

            // where the violation took place
            violationLocation: this.readText(data.incidentLocation),
            violationLocationCity: this.readCodeName(data.locationCity),
            violationLocationCounty: this.readCodeName(data.locationCounty),
            violationLocationLatitude: this.readText(data.locationLatitude),
            violationLocationLongitude: this.readText(data.locationLongitude),

            // violator; the record's person block is what the form shows as the violator
            violatorCity: this.readText(data.personCity),
            violatorCommercialDriverLicenseNo: commercialDriverLicense.no,
            violatorCommercialDriverLicenseYes: commercialDriverLicense.yes,
            violatorDateOfBirth: this.readText(data.personDateOfBirth),
            violatorDriverLicenseClass: this.readCodeValue(data.personDlClass),
            violatorDriverLicenseNumber: this.readText(data.personLicenseNumber),
            violatorDriverLicenseState: this.readCodeValue(data.personLicenseState),
            violatorEyeColor: this.readCodeName(data.personEyeColor),
            violatorFirstName: this.readText(data.personFirstName),
            violatorHairColor: this.readCodeName(data.personHairColor),
            violatorHeight: this.readMeasurementAsText(data.personHeight),
            violatorLastName: this.readText(data.personLastName),
            violatorMiddleName: this.readText(data.personMiddleName),
            violatorRace: this.readCodeValue(data.personRace),
            violatorSex: this.readCodeValue(data.personSex),
            violatorState: this.readCodeValue(data.personState),
            violatorStreetAddress: this.readText(data.personStreetAddress),
            violatorWeight: this.readMeasurement(data.personWeight),
            violatorZipCode: this.readText(data.personZipCode)
        };
    }

    /** Reads the display name of a coded lookup value, e.g. `CHARLESTON` for a county. */
    private readCodeName(value: CodedValue | undefined): string | undefined {
        return typeof value === "object" ? this.readText(value.name) : this.readText(value);
    }

    /** Reads the code of a coded lookup value, e.g. `SC` for a state. */
    private readCodeValue(value: CodedValue | undefined): string | undefined {
        return typeof value === "object" ? this.readText(value.value) : this.readText(value);
    }

    /** Reads a measurement the record carries as a number, treating an unrecorded 0 as absent. */
    private readMeasurement(value: number | undefined): number | undefined {
        return value ? value : undefined;
    }

    /** Reads a measurement the record carries as a number into a field the form shows as text. */
    private readMeasurementAsText(value: number | undefined): string | undefined {
        return value ? String(value) : undefined;
    }

    /** Reads a numeric field the record carries as text, ignoring a blank or non-numeric value. */
    private readNumber(value: string | undefined): number | undefined {
        const trimmed = this.readText(value);
        return trimmed && isNumeric(trimmed) ? Number(trimmed) : undefined;
    }

    /** Reads the arresting officer's name, which the record carries as officer details rather than as text. */
    private readOfficerName(parsed: S438CitationForm): string | undefined {
        const data = parsed.data;
        const fullName = this.readText(data.arrestingOfficerName?.fullName);

        if (fullName) {
            return fullName;
        }

        const parts = [this.readText(data.arrestingOfficerFirstName), this.readText(data.arrestingOfficerLastName)];
        const joined = parts.filter(part => part !== undefined).join(" ");

        return joined ? joined : undefined;
    }

    /**
     * Reads the record's workflow state as the status the form reports, which is what decides the watermark a
     * read-only form is stamped with. The states are checked most-final first, since a record can carry more
     * than one flag - a voided record was issued before it was voided. An approved record carries no watermark
     * of its own, so it reports as issued.
     */
    private readStatus(parsed: S438CitationForm): FormStatus {
        const data = parsed.data;

        if (data.isVoided) {
            return "voided";
        }

        if (data.isRejected) {
            return "rejected";
        }

        if (data.isIssued || data.isApproved) {
            return "issued";
        }

        return data.isInProgress ? "inProgress" : "draft";
    }

    /** Reads a text field, treating a blank or whitespace-only value as absent so the form keeps its default. */
    private readText(value: string | undefined): string | undefined {
        const trimmed = value?.trim();
        return trimmed ? trimmed : undefined;
    }

    /** Splits a yes/no answer into the pair of checkboxes the form uses for it; neither is set when unanswered. */
    private readYesNo(value: string | undefined): IYesNoAnswer {
        const answer = this.readText(value)?.toLowerCase();

        if (answer === "yes" || answer === "y" || answer === "true") {
            return { no: false, yes: true };
        }

        if (answer === "no" || answer === "n" || answer === "false") {
            return { no: true, yes: false };
        }

        return {};
    }
}
