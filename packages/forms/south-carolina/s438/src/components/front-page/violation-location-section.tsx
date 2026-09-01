import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { ViolationLocationSectionModel } from "../../models/front-page/violation-location-section";

interface IViolationLocationSectionProps {
    /** The violation location section's current field values. */
    readonly section: ViolationLocationSectionModel;
    /** Invoked when a field in the violation location section changes. */
    onChange?: (section: ViolationLocationSectionModel) => void;
}

/** Defines the violation location section for the front page of the S438 citation form. */
export default function ViolationLocationSection({ section, onChange }: IViolationLocationSectionProps): React.JSX.Element {
    const location = section.getLocation();
    const county = section.getCounty();
    const latitude = section.getLatitude();
    const longitude = section.getLongitude();
    const city = section.getCity();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={location.label} labelFor={location.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={location.id}
                            disabled={!location.getIsEnabled()}
                            invalid={location.getHasError()}
                            value={location.getValue()}
                            onChange={(value) => onChange?.(section.set(section.violationLocation, location.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={county.label} labelFor={county.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={county.id}
                            disabled={!county.getIsEnabled()}
                            invalid={county.getHasError()}
                            value={county.getValue()}
                            onChange={(value) => onChange?.(section.set(section.violationLocationCounty, county.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={latitude.label} labelFor={latitude.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={latitude.id}
                            disabled={!latitude.getIsEnabled()}
                            invalid={latitude.getHasError()}
                            value={latitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.violationLocationLatitude, latitude.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={longitude.label} labelFor={longitude.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={longitude.id}
                            disabled={!longitude.getIsEnabled()}
                            invalid={longitude.getHasError()}
                            value={longitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.violationLocationLongitude, longitude.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={city.label} labelFor={city.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={city.id}
                            disabled={!city.getIsEnabled()}
                            invalid={city.getHasError()}
                            value={city.getValue()}
                            onChange={(value) => onChange?.(section.set(section.violationLocationCity, city.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
