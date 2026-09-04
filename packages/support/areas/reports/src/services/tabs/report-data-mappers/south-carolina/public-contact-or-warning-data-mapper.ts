import { IFormInstance } from "@api/ethos";
import { IOptionValue, FormStatus } from "@forms/core";
import { IPublicContactOrWarningData } from "@forms/public-contact-or-warning";
import { publicContactOrWarningSchema, CodedValue, PublicContactOrWarningForm } from "@support/workbench";

import { DataMapper, IDataMapper } from "../data-mapper";
import { ReportDataMapResult } from "../types";
import { isNumeric, toIsoDate } from "../../../../utils";

/** The identity `@forms/public-contact-or-warning` registers with the form catalog. */
const publicContactOrWarningIdentity = { name: "SC Form 432 - Public Contact / Warning", version: "1.0" };

/** A yes/no answer read off a record, as the pair of checkboxes the form represents it with. */
interface IYesNoAnswer {
    readonly no?: boolean;
    readonly yes?: boolean;
}

/** Maps a South Carolina Form 432 public contact/warning record into the form catalog's data shape. */
export class PublicContactOrWarningDataMapper extends DataMapper implements IDataMapper {
    map(report: IFormInstance): ReportDataMapResult {
        const parseResult = this.parse<PublicContactOrWarningForm>(publicContactOrWarningSchema, report);

        if (!parseResult.success) {
            return parseResult;
        }

        // the form's contract carries only the fields the form owns and no identity of its own, so the catalog
        // identity and the record's workflow status are stamped on here.
        return {
            success: true,
            data: {
                ...this.mapToFormData(parseResult.data),
                ...publicContactOrWarningIdentity,
                status: this.readStatus(parseResult.data),
                type: "none"
            }
        };
    }

    /**
     * Maps the record's parsed data into the data contract `@forms/public-contact-or-warning` publishes.
     *
     * Only the fields the form owns are produced; the record's workflow and metadata keys - its report number,
     * client version, approval and void blocks - have no field on the form and stay with the caller. A key the
     * record does not carry is left undefined so the form keeps its default rather than being blanked.
     */
    private mapToFormData(parsed: PublicContactOrWarningForm): IPublicContactOrWarningData {
        const data = parsed.data;

        // one answer on the record, two checkboxes on the form
        const consentRequested = this.readYesNo(data.searchesConsentSearchRequested);
        const consentGiven = this.readYesNo(data.searchesConsentGiven);

        return {
            // agency; the county field shows the county's name rather than its numeric code
            agencyCity: this.readText(data.agencyCity),
            agencyCounty: this.readCode(data.agencyCounty),
            agencyName: this.readText(data.agencyName),

            // person; the record's contact location is what the form shows as the person's coordinates
            personDateOfBirth: toIsoDate(data.personDateOfBirth),
            personDriverLicenseNumber: this.readText(data.personLicenseNumber),
            personFirstName: this.readText(data.personFirstName),
            personGender: this.readCode(data.personSex),
            personLastName: this.readText(data.personLastName),
            personLatitude: this.readText(data.locationLatitude),
            personLicensedState: this.readCode(data.personLicenseState),
            personLongitude: this.readText(data.locationLongitude),
            personMiddleInitial: this.readText(data.personMiddleName)?.charAt(0),
            personRace: this.readCode(data.personRace),

            // route
            routeNumberOrName: this.readText(data.locationPrimaryRoad),
            routeType: this.readCodeValue(data.locationRouteCategory),

            // stop
            stopCadCallNumber: this.readText(data.cadCallNumber),
            stopCounty: this.readCode(data.locationCounty),
            stopDate: toIsoDate(data.contactDate),
            stopTime: this.readText(data.contactTime),

            // vehicle
            vehicleCmv: data.commercialVehicle,
            vehicleLicenseNumber: this.readText(data.vehicleLicenseNumber),
            vehicleMake: this.readCode(data.vehicleMake),
            vehicleModel: this.readCode(data.vehicleModel),
            vehicleState: this.readCode(data.vehicleState),
            vehicleYear: this.readNumber(data.vehicleYear),

            // officer
            officerIssuedBy: this.readText(data.officerFullName),
            officerRank: this.readText(data.officerRank),
            officerScCjaNumber: this.readText(data.sccjaOfficerNumber),

            // nature of contact
            natureChangingLanesUnlawfully: data.natureOfContactChangingLanesUnlawfully,
            natureContactOnly: data.natureOfContactContactOnly,
            natureDefectiveEquipment: data.natureOfContactDefectiveEquipment,
            natureDisregardingStopSign: data.natureOfContactDisregardingStopSign,
            natureDisregardingTrafficSignal: data.natureOfContactDisregardingTrafficSignal,
            natureDriversLicenseViolation: data.natureOfContactDriversLicenseViolation,
            natureFailureToDimLights: data.natureOfContactFailureToDimLights,
            natureFollowingTooClose: data.natureOfContactFollowingTooClose,
            // the form's "Hands Free Violation" is the record's older texting wording
            natureHandsFreeViolation: data.natureOfContactTextingViolation,
            natureImmigrationStop: data.natureOfContactImmigrationStop,
            natureImproperBacking: data.natureOfContactImproperBacking,
            natureImproperLaneUse: data.natureOfContactImproperLaneUse,
            natureImproperLights: data.natureOfContactImproperLights,
            natureImproperPassing: data.natureOfContactImproperPassing,
            natureImproperTurn: data.natureOfContactImproperTurn,
            natureNoRightOfWay: data.natureOfContactNoRightOfWay,
            natureOther: data.natureOfContactOther,
            natureOtherSpecify: this.readText(data.natureOfContactSpecifyOther),
            naturePedestrian: data.natureOfContactPedestrian,
            natureSeatBeltViolation: data.natureOfContactSeatBeltViolation,
            natureSpeeding: data.natureOfContactSpeeding,
            natureVehicleLicenseViolation: data.natureOfContactVehicleLicenseViolation,

            // primary reason for contact; the record's `recordContactOther` flag has no field on the form, which
            // uses the presence of an explanation as its "other" instead.
            primaryReasonBolo: data.recordContactBolo,
            primaryReasonMotoristAssistance: data.recordContactMotoristAssistance,
            primaryReasonMovingViolation: data.recordContactMovingViolation,
            primaryReasonNonMovingViolation: data.recordContactNonMovingViolation,
            primaryReasonOtherSpecify: this.readText(data.recordContactSpecifyOther),
            primaryReasonSuspiciousActivity: data.recordContactSuspiciousActivity,
            primaryReasonTrafficCollision: data.recordContactTrafficCollision,

            // searches; the record's `searchesOther` flag has no field on the form, for the same reason.
            searchesBasisOtherSpecify: this.readText(data.searchesSpecifyOther),
            searchesConsentGivenNo: consentGiven.no,
            searchesConsentGivenYes: consentGiven.yes,
            searchesConsentRequestedNo: consentRequested.no,
            searchesConsentRequestedYes: consentRequested.yes,
            searchesIncidentToArrest: data.searchesIncidentToArrest,
            searchesInventoryVehicleTowed: data.searchesInventory,
            searchesMadeByConsent: data.searchMadeByConsent,
            searchesOfDriver: data.searchesOfDriver,
            searchesOfPassenger: data.searchesOfPassenger,
            searchesOfPedestrian: data.searchesOfPedestrian,
            searchesOfVehicle: data.searchesOfVehicle,
            searchesProbableCause: data.searchesProbableCause
        };
    }

    /** Reads a coded lookup value as the code/description pair an option field holds, e.g. `M`/`MALE` for a sex. */
    private readCode(value: CodedValue | undefined): IOptionValue | undefined {
        const code = this.readCodeValue(value);
        return code === undefined ? undefined : { value: code, description: this.readCodeName(value) ?? "" };
    }

    /** Reads the display name of a coded lookup value, e.g. `RICHLAND` for a county. */
    private readCodeName(value: CodedValue | undefined): string | undefined {
        return typeof value === "object" ? this.readText(value.name) : this.readText(value);
    }

    /** Reads the code of a coded lookup value, e.g. `SC` for a state. */
    private readCodeValue(value: CodedValue | undefined): string | undefined {
        return typeof value === "object" ? this.readText(value.value) : this.readText(value);
    }

    /** Reads a numeric field the record carries as text, ignoring a blank or non-numeric value. */
    private readNumber(value: string | undefined): number | undefined {
        const trimmed = this.readText(value);
        return trimmed && isNumeric(trimmed) ? Number(trimmed) : undefined;
    }

    /**
     * Reads the record's workflow state as the status the form reports, which is what decides the watermark a
     * read-only form is stamped with. The states are checked most-final first, since a record can carry more
     * than one flag - a voided record was issued before it was voided. An approved record carries no watermark
     * of its own, so it reports as issued.
     */
    private readStatus(parsed: PublicContactOrWarningForm): FormStatus {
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
