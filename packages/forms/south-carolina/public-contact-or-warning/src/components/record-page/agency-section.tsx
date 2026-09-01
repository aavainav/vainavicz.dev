import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { AgencySectionModel } from "../../models/record-page/agency-section";

interface IAgencySectionProps {
    /** The agency section's current field values. */
    readonly section: AgencySectionModel;
    /** Invoked when a field in the agency section changes. */
    onChange?: (section: AgencySectionModel) => void;
}

/** Defines the agency section of the public contact/warning record. */
export const AgencySection = ({ section, onChange }: IAgencySectionProps): React.JSX.Element => {
    const agencyName = section.getAgencyName();
    const city = section.getCity();
    const county = section.getCounty();

    return (
        <FSection>
            <div className="text-center">
                <h4 className="fw-bold mb-0">STATE OF SOUTH CAROLINA</h4>
                <h4 className="fw-bold mb-0">PUBLIC CONTACT / WARNING</h4>
            </div>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={agencyName.label} labelFor={agencyName.id} border="hidden">
                        <FFieldInput
                            id={agencyName.id}
                            disabled={!agencyName.getIsEnabled()}
                            invalid={agencyName.getHasError()}
                            value={agencyName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.agencyName, agencyName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={city.label} labelFor={city.id} border="hidden">
                        <FFieldInput
                            id={city.id}
                            disabled={!city.getIsEnabled()}
                            invalid={city.getHasError()}
                            value={city.getValue()}
                            onChange={(value) => onChange?.(section.set(section.city, city.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={county.label} labelFor={county.id} border="hidden">
                        <FFieldInput
                            id={county.id}
                            disabled={!county.getIsEnabled()}
                            invalid={county.getHasError()}
                            value={county.getValue()}
                            onChange={(value) => onChange?.(section.set(section.county, county.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
};
