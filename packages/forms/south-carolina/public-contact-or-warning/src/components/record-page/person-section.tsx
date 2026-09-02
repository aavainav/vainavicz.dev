import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { PersonSectionModel } from "../../models/record-page/person-section";

interface IPersonSectionProps {
    /** The person section's current field values. */
    readonly section: PersonSectionModel;
    /** Invoked when a field in the person section changes. */
    onChange?: (section: PersonSectionModel) => void;
}

/** Defines the person section (the person contacted) of the public contact/warning record. */
export const PersonSection = ({ section, onChange }: IPersonSectionProps): React.JSX.Element => {
    const firstName = section.getFirstName();
    const middleInitial = section.getMiddleInitial();
    const lastName = section.getLastName();
    const licensedState = section.getLicensedState();
    const driverLicenseNumber = section.getDriverLicenseNumber();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <FFieldControl width={325} label={firstName.label} labelFor={firstName.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={firstName.id}
                        disabled={!firstName.getIsEnabled()}
                        invalid={firstName.getHasError()}
                        value={firstName.getValue()}
                        onChange={(value) => onChange?.(section.set(section.firstName, firstName.setValue(value)))}
                    />
                </FFieldControl>
                <FFieldControl width={65} label={middleInitial.label} labelFor={middleInitial.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={middleInitial.id}
                        disabled={!middleInitial.getIsEnabled()}
                        invalid={middleInitial.getHasError()}
                        value={middleInitial.getValue()}
                        onChange={(value) => onChange?.(section.set(section.middleInitial, middleInitial.setValue(value)))}
                    />
                </FFieldControl>
                <FFieldControl width={200} label={lastName.label} labelFor={lastName.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={lastName.id}
                        disabled={!lastName.getIsEnabled()}
                        invalid={lastName.getHasError()}
                        value={lastName.getValue()}
                        onChange={(value) => onChange?.(section.set(section.lastName, lastName.setValue(value)))}
                    />
                </FFieldControl>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <FFieldControl width={118} label={licensedState.label} labelFor={licensedState.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={licensedState.id}
                        disabled={!licensedState.getIsEnabled()}
                        invalid={licensedState.getHasError()}
                        value={licensedState.getValue()}
                        onChange={(value) => onChange?.(section.set(section.licensedState, licensedState.setValue(value)))}
                    />
                </FFieldControl>
                <FFieldControl width={472} label={driverLicenseNumber.label} labelFor={driverLicenseNumber.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={driverLicenseNumber.id}
                        disabled={!driverLicenseNumber.getIsEnabled()}
                        invalid={driverLicenseNumber.getHasError()}
                        value={driverLicenseNumber.getValue()}
                        onChange={(value) => onChange?.(section.set(section.driverLicenseNumber, driverLicenseNumber.setValue(value)))}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
