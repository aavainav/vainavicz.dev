import { IFormInstance } from "@api/ethos";
import { ICitation } from "@forms/core";
import { S438CitationForm } from "@support/workbench";

/**
 * Maps a report's raw S438 serialized data (as parsed against `s438CitationSchema`) to the
 * common `ICitation` shape the forms package populates a form model with. The `name`/`version`
 * values here must match the identity `S438CitationModule` registers with the form catalog.
 */
export function mapToCitation(report: IFormInstance, parsed: S438CitationForm): ICitation {
    const data = parsed.data;

    return {
        id: report.uniqueIdentifier,
        name: "S438 Citation Form",
        version: "1.0",
        type: "citation",
        agencyOri: report.agencyOri,
        agencyName: data.agencyName,
        issuedDate: data.issuedDate,
        issuedTime: data.issuedTime,
        violatorFirstName: data.personFirstName,
        violatorLastName: data.personLastName,
        violatorMiddleName: data.personMiddleName || undefined,
        violatorDateOfBirth: data.personDateOfBirth,
        violatorAge: calculateAge(data.personDateOfBirth, data.citationIssuedDate),
        violatorGender: data.personSex.value,
        violatorStreet: data.personStreetAddress,
        violatorCity: data.personCity,
        violatorState: data.personState.value,
        violatorZip: data.personZipCode,
        ownerFirstName: data.ownerFirstName || undefined,
        ownerLastName: data.ownerLastName || undefined,
        ownerMiddleName: data.ownerMiddleName || undefined,
        ownerStreet: data.ownerStreetAddress || undefined,
        ownerCity: data.ownerCity || undefined,
        ownerState: data.ownerState.value || undefined,
        ownerZip: data.ownerZipCode || undefined,
        vehicleMake: data.vehicleMake.value,
        vehicleModel: typeof data.vehicleModel === "string" ? undefined : data.vehicleModel.value,
        vehicleYear: data.vehicleYear ? Number(data.vehicleYear) : undefined,
        violations: data.violation.map(violation => ({
            violationId: violation.data.id.toString(),
            ticketNumber: violation.violationTicketNumber,
            code: violation.data.code,
            description: violation.data.description
        }))
    };
}

function calculateAge(dateOfBirth: string, referenceDate: string): number {
    const birth = new Date(dateOfBirth);
    const reference = new Date(referenceDate);

    if (isNaN(birth.getTime()) || isNaN(reference.getTime())) {
        return 0;
    }

    let age = reference.getFullYear() - birth.getFullYear();
    const hasNotHadBirthdayYet = reference.getMonth() < birth.getMonth() ||
        (reference.getMonth() === birth.getMonth() && reference.getDate() < birth.getDate());

    if (hasNotHadBirthdayYet) {
        age--;
    }

    return age;
}
