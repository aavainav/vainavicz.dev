import React from "react";
import { ISectionBinding, FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { VehicleSectionModel } from "../../models/record-page/vehicle-section";

interface IVehicleSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<VehicleSectionModel>;
}

/** Defines the vehicle section of the public contact/warning record. */
export const VehicleSection = ({ binding }: IVehicleSectionProps): React.JSX.Element => {
    const section = binding.get();
    const licenseNumber = section.getLicenseNumber();
    const state = section.getState();
    const make = section.getMake();
    const year = section.getYear();
    const cmv = section.getCmv();

    return (
        <FSection>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={173} label={licenseNumber.label} labelFor={licenseNumber.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={licenseNumber.id}
                        disabled={!licenseNumber.getIsEnabled()}
                        invalid={licenseNumber.getHasError()}
                        value={licenseNumber.getValue()}
                        onChange={(value) => binding.setValue(section.licenseNumber, value)}
                    />
                </FFieldControl>
                <FFieldControl width={85} label={state.label} labelFor={state.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={state.id}
                        disabled={!state.getIsEnabled()}
                        invalid={state.getHasError()}
                        value={state.getValue()}
                        onChange={(value) => binding.setValue(section.state, value)}
                    />
                </FFieldControl>
                <FFieldControl width={150} label={make.label} labelFor={make.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={make.id}
                        disabled={!make.getIsEnabled()}
                        invalid={make.getHasError()}
                        value={make.getValue()}
                        onChange={(value) => binding.setValue(section.make, value)}
                    />
                </FFieldControl>
                <FFieldControl width={65} label={year.label} labelFor={year.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={year.id}
                        disabled={!year.getIsEnabled()}
                        invalid={year.getHasError()}
                        value={year.getValue()}
                        onChange={(value) => binding.setValue(section.year, Number(value))}
                    />
                </FFieldControl>
                <FBorder width={115} height={44} borderEdges={["left", "top"]}>
                    <FFieldCheckbox
                        id={cmv.id}
                        label={cmv.label}
                        checked={cmv.getValue() as boolean}
                        disabled={!cmv.getIsEnabled()}
                        onChange={(checked) => binding.setValue(section.cmv, checked)}
                    />
                </FBorder>
            </FFormStackPanel>
        </FSection>
    );
};
