import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { VehicleSectionModel } from "../../models/front-page/vehicle-section";

interface IVehicleSectionProps {
    readonly section: VehicleSectionModel;
    onChange?: (section: VehicleSectionModel) => void;
}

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
                        <FFieldInput id={vehicleLicenseNumber.id} value={vehicleLicenseNumber.getValue()} onChange={(value) => onChange?.(section.set(section.licenseNumber, vehicleLicenseNumber.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleState.label} labelFor={vehicleState.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={vehicleState.id} value={vehicleState.getValue()} onChange={(value) => onChange?.(section.set(section.licenseState, vehicleState.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleMake.label} labelFor={vehicleMake.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={vehicleMake.id} value={vehicleMake.getValue()} onChange={(value) => onChange?.(section.set(section.make, vehicleMake.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={vehicleYear.label} labelFor={vehicleYear.id} borderEdges={["left", "top", "right"]}>
                        <FFieldInput id={vehicleYear.id} value={vehicleYear.getValue()} onChange={(value) => onChange?.(section.set(section.year, vehicleYear.setValue(Number(value))))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
