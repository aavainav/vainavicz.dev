import React from "react";
import { useService } from "@common/react";
import { FFieldControl, FFieldInput, FFieldSelect, FFormStackPanel, FSection, IOptionValue } from "@forms/core";
import { IPublicContactOrWarningService } from "../../services";
import { PersonSectionModel } from "../../models/record-page/person-section";

interface IPersonSectionProps {
    /** The person section's current field values. */
    readonly section: PersonSectionModel;
    /** Invoked when a field in the person section changes. */
    onChange?: (section: PersonSectionModel) => void;
}

/** Defines the person section (the person contacted) of the public contact/warning record. */
export const PersonSection = ({ section, onChange }: IPersonSectionProps): React.JSX.Element => {
    const publicContactOrWarningService = useService<IPublicContactOrWarningService>(IPublicContactOrWarningService);

    const firstName = section.getFirstName();
    const middleInitial = section.getMiddleInitial();
    const lastName = section.getLastName();
    const licensedState = section.getLicensedState();
    const driverLicenseNumber = section.getDriverLicenseNumber();
    const race = section.getRace();
    const gender = section.getGender();
    const dateOfBirth = section.getDateOfBirth();
    const latitude = section.getLatitude();
    const longitude = section.getLongitude();

    const genderOptions = publicContactOrWarningService.getGenderOptions();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={firstName.label} labelFor={firstName.id} borderEdges={["top"]}>
                        <FFieldInput
                            id={firstName.id}
                            disabled={!firstName.getIsEnabled()}
                            invalid={firstName.getHasError()}
                            value={firstName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.firstName, firstName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-25">
                    <FFieldControl label={middleInitial.label} labelFor={middleInitial.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={middleInitial.id}
                            disabled={!middleInitial.getIsEnabled()}
                            invalid={middleInitial.getHasError()}
                            value={middleInitial.getValue()}
                            onChange={(value) => onChange?.(section.set(section.middleInitial, middleInitial.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={lastName.label} labelFor={lastName.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={lastName.id}
                            disabled={!lastName.getIsEnabled()}
                            invalid={lastName.getHasError()}
                            value={lastName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.lastName, lastName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-25">
                    <FFieldControl label={licensedState.label} labelFor={licensedState.id} borderEdges={["top"]}>
                        <FFieldInput
                            id={licensedState.id}
                            disabled={!licensedState.getIsEnabled()}
                            invalid={licensedState.getHasError()}
                            value={licensedState.getValue()}
                            onChange={(value) => onChange?.(section.set(section.licensedState, licensedState.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={driverLicenseNumber.label} labelFor={driverLicenseNumber.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={driverLicenseNumber.id}
                            disabled={!driverLicenseNumber.getIsEnabled()}
                            invalid={driverLicenseNumber.getHasError()}
                            value={driverLicenseNumber.getValue()}
                            onChange={(value) => onChange?.(section.set(section.driverLicenseNumber, driverLicenseNumber.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-25">
                    <FFieldControl label={race.label} labelFor={race.id} borderEdges={["top"]}>
                        <FFieldInput
                            id={race.id}
                            disabled={!race.getIsEnabled()}
                            invalid={race.getHasError()}
                            value={race.getValue()}
                            onChange={(value) => onChange?.(section.set(section.race, race.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-25">
                    <FFieldControl label={gender.label} labelFor={gender.id} borderEdges={["left", "top"]}>
                        <FFieldSelect
                            id={gender.id}
                            disabled={!gender.getIsEnabled()}
                            format="valueOnly"
                            invalid={gender.getHasError()}
                            options={genderOptions}
                            value={gender.getValue()}
                            onChange={(value) => onChange?.(section.set(section.gender, gender.setValue(value as IOptionValue)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={dateOfBirth.label} labelFor={dateOfBirth.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            type="date"
                            id={dateOfBirth.id}
                            disabled={!dateOfBirth.getIsEnabled()}
                            invalid={dateOfBirth.getHasError()}
                            value={dateOfBirth.getValue()}
                            onChange={(value) => onChange?.(section.set(section.dateOfBirth, dateOfBirth.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-50">
                    <FFieldControl label={latitude.label} labelFor={latitude.id} borderEdges={["top"]}>
                        <FFieldInput
                            id={latitude.id}
                            disabled={!latitude.getIsEnabled()}
                            invalid={latitude.getHasError()}
                            value={latitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.latitude, latitude.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={longitude.label} labelFor={longitude.id} borderEdges={["top", "right"]}>
                        <FFieldInput
                            id={longitude.id}
                            disabled={!longitude.getIsEnabled()}
                            invalid={longitude.getHasError()}
                            value={longitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.longitude, longitude.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
};
