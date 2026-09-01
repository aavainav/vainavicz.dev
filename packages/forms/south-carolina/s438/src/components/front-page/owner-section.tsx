import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { OwnerSectionModel } from "../../models/front-page/owner-section";

interface IOwnerSectionProps {
    /** The owner section's current field values. */
    readonly section: OwnerSectionModel;
    /** Invoked when a field in the owner section changes. */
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
                        <FFieldInput
                            id={firstName.id}
                            disabled={!firstName.getIsEnabled()}
                            invalid={firstName.getHasError()}
                            value={firstName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.firstName, firstName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={middleName.label} labelFor={middleName.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={middleName.id}
                            disabled={!middleName.getIsEnabled()}
                            invalid={middleName.getHasError()}
                            value={middleName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.middleName, middleName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={lastName.label} labelFor={lastName.id} borderEdges={["left", "top", "right"]}>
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
                <div className="w-100">
                    <FFieldControl label={streetAddress.label} labelFor={streetAddress.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={streetAddress.id}
                            disabled={!streetAddress.getIsEnabled()}
                            invalid={streetAddress.getHasError()}
                            value={streetAddress.getValue()}
                            onChange={(value) => onChange?.(section.set(section.streetAddress, streetAddress.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={city.label} labelFor={city.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={city.id}
                            disabled={!city.getIsEnabled()}
                            invalid={city.getHasError()}
                            value={city.getValue()}
                            onChange={(value) => onChange?.(section.set(section.city, city.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={state.label} labelFor={state.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={state.id}
                            disabled={!state.getIsEnabled()}
                            invalid={state.getHasError()}
                            value={state.getValue()}
                            onChange={(value) => onChange?.(section.set(section.state, state.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={zipCode.label} labelFor={zipCode.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={zipCode.id}
                            disabled={!zipCode.getIsEnabled()}
                            invalid={zipCode.getHasError()}
                            value={zipCode.getValue()}
                            onChange={(value) => onChange?.(section.set(section.zipCode, zipCode.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
