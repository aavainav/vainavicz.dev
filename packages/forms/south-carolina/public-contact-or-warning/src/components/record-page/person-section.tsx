import React from "react";
import { ISectionBinding, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { PersonSectionModel } from "../../models/record-page/person-section";

interface IPersonSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<PersonSectionModel>;
}

/** Defines the person section (the person contacted) of the public contact/warning record. */
export const PersonSection = ({ binding }: IPersonSectionProps): React.JSX.Element => {
    const section = binding.get();
    const firstName = section.getFirstName();
    const middleInitial = section.getMiddleInitial();
    const lastName = section.getLastName();
    const licensedState = section.getLicensedState();
    const driverLicenseNumber = section.getDriverLicenseNumber();

    return (
        <FSection>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={323} label={firstName.label} labelFor={firstName.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={firstName.id}
                        disabled={!firstName.getIsEnabled()}
                        invalid={firstName.getHasError()}
                        value={firstName.getValue()}
                        onChange={(value) => binding.setValue(section.firstName, value)}
                    />
                </FFieldControl>
                <FFieldControl width={65} label={middleInitial.label} labelFor={middleInitial.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={middleInitial.id}
                        disabled={!middleInitial.getIsEnabled()}
                        invalid={middleInitial.getHasError()}
                        value={middleInitial.getValue()}
                        onChange={(value) => binding.setValue(section.middleInitial, value)}
                    />
                </FFieldControl>
                <FFieldControl width={200} label={lastName.label} labelFor={lastName.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={lastName.id}
                        disabled={!lastName.getIsEnabled()}
                        invalid={lastName.getHasError()}
                        value={lastName.getValue()}
                        onChange={(value) => binding.setValue(section.lastName, value)}
                    />
                </FFieldControl>
            </FFormStackPanel>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={118} label={licensedState.label} labelFor={licensedState.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={licensedState.id}
                        disabled={!licensedState.getIsEnabled()}
                        invalid={licensedState.getHasError()}
                        value={licensedState.getValue()}
                        onChange={(value) => binding.setValue(section.licensedState, value)}
                    />
                </FFieldControl>
                <FFieldControl width={470} label={driverLicenseNumber.label} labelFor={driverLicenseNumber.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={driverLicenseNumber.id}
                        disabled={!driverLicenseNumber.getIsEnabled()}
                        invalid={driverLicenseNumber.getHasError()}
                        value={driverLicenseNumber.getValue()}
                        onChange={(value) => binding.setValue(section.driverLicenseNumber, value)}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
