import React from "react";
import { FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/record-page/vehicle-section";

interface IVehicleSectionProps {
    /** The vehicle section's current field values. */
    readonly section: VehicleSectionModel;
    /** Invoked when a field in the vehicle section changes. */
    onChange?: (section: VehicleSectionModel) => void;
}

/** Defines the vehicle section of the public contact/warning record. */
export const VehicleSection = ({ section, onChange }: IVehicleSectionProps): React.JSX.Element => {
    const licenseNumber = section.getLicenseNumber();
    const state = section.getState();
    const make = section.getMake();
    const year = section.getYear();
    const cmv = section.getCmv();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={licenseNumber.label} labelFor={licenseNumber.id} borderEdges={["top"]}>
                        <FFieldInput
                            id={licenseNumber.id}
                            disabled={!licenseNumber.getIsEnabled()}
                            invalid={licenseNumber.getHasError()}
                            value={licenseNumber.getValue()}
                            onChange={(value) => onChange?.(section.set(section.licenseNumber, licenseNumber.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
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
                    <FFieldControl label={make.label} labelFor={make.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={make.id}
                            disabled={!make.getIsEnabled()}
                            invalid={make.getHasError()}
                            value={make.getValue()}
                            onChange={(value) => onChange?.(section.set(section.make, make.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={year.label} labelFor={year.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={year.id}
                            disabled={!year.getIsEnabled()}
                            invalid={year.getHasError()}
                            value={year.getValue()}
                            onChange={(value) => onChange?.(section.set(section.year, year.setValue(Number(value))))}
                        />
                    </FFieldControl>
                </div>
                <FBorder borderEdges={["left", "top"]}>
                    <FFieldCheckbox
                        id={cmv.id}
                        label={cmv.label}
                        checked={cmv.getValue() as boolean}
                        disabled={!cmv.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.cmv, cmv.setValue(checked)))}
                    />
                </FBorder>
            </FFormStackPanel>
        </FSection>
    );
};
