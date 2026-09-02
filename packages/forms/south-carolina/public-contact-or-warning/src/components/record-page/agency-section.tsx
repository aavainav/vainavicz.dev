import React from "react";
import { ISectionBinding, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { AgencySectionModel } from "../../models/record-page/agency-section";

interface IAgencySectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<AgencySectionModel>;
}

/** Defines the agency section of the public contact/warning record. */
export const AgencySection = ({ binding }: IAgencySectionProps): React.JSX.Element => {
    const section = binding.get();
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
                <FFieldControl width={350} label={agencyName.label} labelFor={agencyName.id} border="hidden">
                    <FFieldInput
                        id={agencyName.id}
                        disabled={!agencyName.getIsEnabled()}
                        invalid={agencyName.getHasError()}
                        value={agencyName.getValue()}
                        onChange={(value) => binding.setValue(section.agencyName, value)}
                    />
                </FFieldControl>
                <FFormStackPanel direction="vertical">
                    <FFieldControl width={240} height={20} label={city.label} labelFor={city.id} border="hidden">
                        <FFieldInput
                            id={city.id}
                            disabled={!city.getIsEnabled()}
                            invalid={city.getHasError()}
                            value={city.getValue()}
                            onChange={(value) => binding.setValue(section.city, value)}
                        />
                    </FFieldControl>
                    <FFieldControl width={240} height={20} label={county.label} labelFor={county.id} border="hidden">
                        <FFieldInput
                            id={county.id}
                            disabled={!county.getIsEnabled()}
                            invalid={county.getHasError()}
                            value={county.getValue()}
                            onChange={(value) => binding.setValue(section.county, value)}
                        />
                    </FFieldControl>
                </FFormStackPanel>
            </FFormStackPanel>
        </FSection>
    );
};
