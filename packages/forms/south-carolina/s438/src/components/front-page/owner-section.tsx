import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { OwnerSectionModel } from "../../models/front-page/owner-section";

interface IOwnerSectionProps {
    readonly section: OwnerSectionModel;
    onChange?: (section: OwnerSectionModel) => void;
}

/** Defines the owner section for the front page of the S438 citation form. */
export default function OwnerSection({ section, onChange }: IOwnerSectionProps): React.JSX.Element {
    const firstName = section.getFirstName();
    const middleName = section.getMiddleName();
    const lastName = section.getLastName();
    const streetAddress = section.getStreetAddress();
    const city = section.getCity();
    const state = section.getState();
    const zipCode = section.getZipCode();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={firstName.label} labelFor={firstName.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={firstName.id} value={firstName.getValue()} disabled={!firstName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.firstName, firstName.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={middleName.label} labelFor={middleName.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={middleName.id} value={middleName.getValue()} disabled={!middleName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.middleName, middleName.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={lastName.label} labelFor={lastName.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={lastName.id} value={lastName.getValue()} disabled={!lastName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.lastName, lastName.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={streetAddress.label} labelFor={streetAddress.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={streetAddress.id} value={streetAddress.getValue()} disabled={!streetAddress.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.streetAddress, streetAddress.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={city.label} labelFor={city.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={city.id} value={city.getValue()} disabled={!city.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.city, city.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={state.label} labelFor={state.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={state.id} value={state.getValue()} disabled={!state.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.state, state.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={zipCode.label} labelFor={zipCode.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={zipCode.id} value={zipCode.getValue()} disabled={!zipCode.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.zipCode, zipCode.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
