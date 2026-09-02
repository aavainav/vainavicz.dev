import React from "react";
import { FBorder, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { PersonSectionModel } from "../../models/record-page/person-section";

interface ILatitudeLongitudeSectionProps {
    /** The person section's current field values. */
    readonly section: PersonSectionModel;
    /** Invoked when a field in the person section changes. */
    onChange?: (section: PersonSectionModel) => void;
}

/** Defines the latitude/longitude section of the public contact/warning record. */
export const LatitudeLongitudeSection = ({ section, onChange }: ILatitudeLongitudeSectionProps): React.JSX.Element => {
    const latitude = section.getLatitude();
    const longitude = section.getLongitude();

    return (
        <FSection>
            <FFormStackPanel direction="vertical">
                <FFormStackPanel direction="horizontal">
                    <FBorder width={100}>
                        <span>LATITUDE</span>
                    </FBorder>
                    <FFieldControl width={107} height={22} label={latitude.label} labelFor={latitude.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={latitude.id}
                            disabled={!latitude.getIsEnabled()}
                            invalid={latitude.getHasError()}
                            value={latitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.latitude, latitude.setValue(value)))}
                        />
                    </FFieldControl>
                </FFormStackPanel>
                <FFormStackPanel direction="horizontal">
                    <FBorder width={100}>
                        <span>LONGITUDE</span>
                    </FBorder>
                    <FFieldControl width={107} height={22} label={longitude.label} labelFor={longitude.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={longitude.id}
                            disabled={!longitude.getIsEnabled()}
                            invalid={longitude.getHasError()}
                            value={longitude.getValue()}
                            onChange={(value) => onChange?.(section.set(section.longitude, longitude.setValue(value)))}
                        />
                    </FFieldControl>
                </FFormStackPanel>
            </FFormStackPanel>
        </FSection>
    );
};
