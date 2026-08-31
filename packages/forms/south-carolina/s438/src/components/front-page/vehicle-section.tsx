import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    readonly section: VehicleSectionModel;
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
                        <FFieldInput id={vehicleLicenseNumber.id} value={vehicleLicenseNumber.getValue()} disabled={!vehicleLicenseNumber.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.licenseNumber, vehicleLicenseNumber.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleState.label} labelFor={vehicleState.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={vehicleState.id} value={vehicleState.getValue()} disabled={!vehicleState.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.licenseState, vehicleState.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleMake.label} labelFor={vehicleMake.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={vehicleMake.id} value={vehicleMake.getValue()} disabled={!vehicleMake.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.make, vehicleMake.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleYear.label} labelFor={vehicleYear.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={vehicleYear.id} value={vehicleYear.getValue()} disabled={!vehicleYear.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.year, vehicleYear.setValue(Number(value))))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
