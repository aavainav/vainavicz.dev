import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    /** The vehicle section's current field values. */
    readonly section: VehicleSectionModel;
    /** Invoked when a field in the vehicle section changes. */
    onChange?: (section: VehicleSectionModel) => void;
}

/** Defines the vehicle section for the front page of the S438 citation form. */
export default function VehicleSection({ section, onChange }: IVehicleSectionProps): React.JSX.Element {
    const vehicleLicenseNumber = section.getLicenseNumber();
    const vehicleState = section.getLicenseState();
    const vehicleMake = section.getMake();
    const vehicleYear = section.getYear();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={vehicleLicenseNumber.label} labelFor={vehicleLicenseNumber.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={vehicleLicenseNumber.id}
                            disabled={!vehicleLicenseNumber.getIsEnabled()}
                            invalid={vehicleLicenseNumber.getHasError()}
                            value={vehicleLicenseNumber.getValue()}
                            onChange={(value) => onChange?.(section.set(section.licenseNumber, vehicleLicenseNumber.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleState.label} labelFor={vehicleState.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={vehicleState.id}
                            disabled={!vehicleState.getIsEnabled()}
                            invalid={vehicleState.getHasError()}
                            value={vehicleState.getValue()}
                            onChange={(value) => onChange?.(section.set(section.licenseState, vehicleState.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleMake.label} labelFor={vehicleMake.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={vehicleMake.id}
                            disabled={!vehicleMake.getIsEnabled()}
                            invalid={vehicleMake.getHasError()}
                            value={vehicleMake.getValue()}
                            onChange={(value) => onChange?.(section.set(section.make, vehicleMake.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleYear.label} labelFor={vehicleYear.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput
                            id={vehicleYear.id}
                            disabled={!vehicleYear.getIsEnabled()}
                            invalid={vehicleYear.getHasError()}
                            value={vehicleYear.getValue()}
                            onChange={(value) => onChange?.(section.set(section.year, vehicleYear.setValue(Number(value))))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
