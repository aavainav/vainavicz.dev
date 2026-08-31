import React from "react";
import { FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { ViolatorSectionModel } from "../../models/front-page/violator-section";

interface IViolatorSectionProps {
    readonly section: ViolatorSectionModel;
    onChange?: (section: ViolatorSectionModel) => void;
}

/** Defines the violator section for the front page of the S438 citation form. */
export default function ViolatorSection({ section, onChange }: IViolatorSectionProps): React.JSX.Element {
    const firstName = section.getFirstName();
    const middleName = section.getMiddleName();
    const lastName = section.getLastName();
    const streetAddress = section.getStreetAddress();
    const city = section.getCity();
    const state = section.getState();
    const zipCode = section.getZipCode();
    const driverLicenseState = section.getDriverLicenseState();
    const driverLicenseNumber = section.getDriverLicenseNumber();
    const driverLicenseClass = section.getDriverLicenseClass();
    const commercialDriverLicenseYes = section.getCommercialDriverLicenseYes();
    const commercialDriverLicenseNo = section.getCommercialDriverLicenseNo();
    const dateOfBirth = section.getDateOfBirth();
    const height = section.getHeight();
    const weight = section.getWeight();
    const hairColor = section.getHairColor();
    const eyeColor = section.getEyeColor();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={firstName.label} labelFor={firstName.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={firstName.id} value={firstName.getValue()} disabled={!firstName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.firstName, firstName.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={middleName.label} labelFor={middleName.id} borderEdges={["top"]}>
                        <FFieldInput id={middleName.id} value={middleName.getValue()} disabled={!middleName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.middleName, middleName.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={lastName.label} labelFor={lastName.id} borderEdges={["top", "right"]}>
                        <FFieldInput id={lastName.id} value={lastName.getValue()} disabled={!lastName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.lastName, lastName.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={streetAddress.label} labelFor={streetAddress.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={streetAddress.id} value={streetAddress.getValue()} disabled={!streetAddress.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.streetAddress, streetAddress.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={city.label} labelFor={city.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={city.id} value={city.getValue()} disabled={!city.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.city, city.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={state.label} labelFor={state.id} borderEdges={["top"]}>
                        <FFieldInput id={state.id} value={state.getValue()} disabled={!state.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.state, state.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={zipCode.label} labelFor={zipCode.id} borderEdges={["top", "right"]}>
                        <FFieldInput id={zipCode.id} value={zipCode.getValue()} disabled={!zipCode.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.zipCode, zipCode.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-25">
                    <FFieldControl label={driverLicenseState.label} labelFor={driverLicenseState.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={driverLicenseState.id} value={driverLicenseState.getValue()} disabled={!driverLicenseState.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.driverLicenseState, driverLicenseState.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={driverLicenseNumber.label} labelFor={driverLicenseNumber.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={driverLicenseNumber.id} value={driverLicenseNumber.getValue()} disabled={!driverLicenseNumber.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.driverLicenseNumber, driverLicenseNumber.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-25">
                    <FFieldControl label={driverLicenseClass.label} labelFor={driverLicenseClass.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={driverLicenseClass.id} value={driverLicenseClass.getValue()} disabled={!driverLicenseClass.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.driverLicenseClass, driverLicenseClass.setValue(value)))} />
                    </FFieldControl>
                </div>
                <FBorder borderEdges={["left", "top", "right"]}>
                    <span className="fs-6">CDL</span>
                    <div className="d-flex justify-content-evenly">
                        <FFieldCheckbox
                            id={commercialDriverLicenseYes.id}
                            label={commercialDriverLicenseYes.label}
                            checked={commercialDriverLicenseYes.getValue() as boolean}
                            disabled={!commercialDriverLicenseYes.getIsEnabled()}
                            onChange={(checked) => onChange?.(section.set(section.commercialDriverLicenseYes, commercialDriverLicenseYes.setValue(checked)))}
                        />
                        <FFieldCheckbox
                            id={commercialDriverLicenseNo.id}
                            label={commercialDriverLicenseNo.label}
                            checked={commercialDriverLicenseNo.getValue() as boolean}
                            disabled={!commercialDriverLicenseNo.getIsEnabled()}
                            onChange={(checked) => onChange?.(section.set(section.commercialDriverLicenseNo, commercialDriverLicenseNo.setValue(checked)))}
                        />
                    </div>
                </FBorder>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                {/* race/sex are not yet wired to a dropdown input */}
                <div className="w-100">
                    <FFieldControl label={dateOfBirth.label} labelFor={dateOfBirth.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={dateOfBirth.id} value={dateOfBirth.getValue()} disabled={!dateOfBirth.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.dateOfBirth, dateOfBirth.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={height.label} labelFor={height.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={height.id} value={height.getValue()} disabled={!height.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.height, height.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={weight.label} labelFor={weight.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={weight.id} value={weight.getValue()} disabled={!weight.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.weight, weight.setValue(Number(value))))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={hairColor.label} labelFor={hairColor.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={hairColor.id} value={hairColor.getValue()} disabled={!hairColor.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.hairColor, hairColor.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={eyeColor.label} labelFor={eyeColor.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={eyeColor.id} value={eyeColor.getValue()} disabled={!eyeColor.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.eyeColor, eyeColor.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
