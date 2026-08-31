import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { CourtSectionModel } from "../../models/front-page/court-section";

interface ICourtSectionProps {
    readonly section: CourtSectionModel;
    onChange?: (section: CourtSectionModel) => void;
}

/** Defines the court section for the front page of the S438 citation form. */
export default function CourtSection({ section, onChange }: ICourtSectionProps): React.JSX.Element {
    const courtName = section.getCourtName();
    const streetAddress = section.getStreetAddress();
    const dateOfTrial = section.getDateOfTrial();
    const timeOfTrial = section.getTimeOfTrial();
    const city = section.getCity();
    const state = section.getState();
    const zipCode = section.getZipCode();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={courtName.label} labelFor={courtName.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={courtName.id} value={courtName.getValue()} disabled={!courtName.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.courtName, courtName.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={streetAddress.label} labelFor={streetAddress.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={streetAddress.id} value={streetAddress.getValue()} disabled={!streetAddress.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.streetAddress, streetAddress.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={dateOfTrial.label} labelFor={dateOfTrial.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={dateOfTrial.id} value={dateOfTrial.getValue()} disabled={!dateOfTrial.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.dateOfTrial, dateOfTrial.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={timeOfTrial.label} labelFor={timeOfTrial.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={timeOfTrial.id} value={timeOfTrial.getValue()} disabled={!timeOfTrial.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.timeOfTrial, timeOfTrial.setValue(value)))} />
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
                    <FFieldControl label={zipCode.label} labelFor={zipCode.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={zipCode.id} value={zipCode.getValue()} disabled={!zipCode.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.zipCode, zipCode.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
