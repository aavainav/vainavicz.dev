import React from "react";
import { ISectionBinding, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { NatureOfContactSectionModel } from "../../models/record-page/nature-of-contact-section";

interface INatureOfContactSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<NatureOfContactSectionModel>;
}

/** Defines the "Nature of Contact" section (check all that apply) of the public contact/warning record. */
export const NatureOfContactSection = ({ binding }: INatureOfContactSectionProps): React.JSX.Element => {
    const section = binding.get();
    const speeding = section.getSpeeding();
    const contactOnly = section.getContactOnly();
    const improperLaneUse = section.getImproperLaneUse();
    const failureToDimLights = section.getFailureToDimLights();
    const improperBacking = section.getImproperBacking();
    const improperLights = section.getImproperLights();
    const improperTurn = section.getImproperTurn();
    const disregardingStopSign = section.getDisregardingStopSign();
    const seatBeltViolation = section.getSeatBeltViolation();
    const handsFreeViolation = section.getHandsFreeViolation();
    const disregardingTrafficSignal = section.getDisregardingTrafficSignal();
    const followingTooClose = section.getFollowingTooClose();
    const changingLanesUnlawfully = section.getChangingLanesUnlawfully();
    const noRightOfWay = section.getNoRightOfWay();
    const defectiveEquipment = section.getDefectiveEquipment();
    const improperPassing = section.getImproperPassing();
    const driversLicenseViolation = section.getDriversLicenseViolation();
    const vehicleLicenseViolation = section.getVehicleLicenseViolation();
    const pedestrian = section.getPedestrian();
    const immigrationStop = section.getImmigrationStop();
    const other = section.getOther();
    const otherSpecify = section.getOtherSpecify();

    return (
        <FSection>
            <div className="text-center">
                <h6 className="fw-bold mt-4 mb-0">NATURE OF CONTACT</h6>
            </div>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <div className="p-2">
                        <FFieldCheckbox id={speeding.id} label={speeding.label} checked={speeding.getValue() as boolean} disabled={!speeding.getIsEnabled()} invalid={speeding.getHasError()}
                            onChange={(checked) => binding.setValue(section.speeding, checked)} />
                        <FFieldCheckbox id={contactOnly.id} label={contactOnly.label} checked={contactOnly.getValue() as boolean} disabled={!contactOnly.getIsEnabled()} invalid={contactOnly.getHasError()}
                            onChange={(checked) => binding.setValue(section.contactOnly, checked)} />
                        <FFieldCheckbox id={improperLaneUse.id} label={improperLaneUse.label} checked={improperLaneUse.getValue() as boolean} disabled={!improperLaneUse.getIsEnabled()} invalid={improperLaneUse.getHasError()}
                            onChange={(checked) => binding.setValue(section.improperLaneUse, checked)} />
                        <FFieldCheckbox id={failureToDimLights.id} label={failureToDimLights.label} checked={failureToDimLights.getValue() as boolean} disabled={!failureToDimLights.getIsEnabled()} invalid={failureToDimLights.getHasError()}
                            onChange={(checked) => binding.setValue(section.failureToDimLights, checked)} />
                        <FFieldCheckbox id={improperBacking.id} label={improperBacking.label} checked={improperBacking.getValue() as boolean} disabled={!improperBacking.getIsEnabled()} invalid={improperBacking.getHasError()}
                            onChange={(checked) => binding.setValue(section.improperBacking, checked)} />
                        <FFieldCheckbox id={improperLights.id} label={improperLights.label} checked={improperLights.getValue() as boolean} disabled={!improperLights.getIsEnabled()} invalid={improperLights.getHasError()}
                            onChange={(checked) => binding.setValue(section.improperLights, checked)} />
                        <FFieldCheckbox id={improperTurn.id} label={improperTurn.label} checked={improperTurn.getValue() as boolean} disabled={!improperTurn.getIsEnabled()} invalid={improperTurn.getHasError()}
                            onChange={(checked) => binding.setValue(section.improperTurn, checked)} />
                        <FFieldCheckbox id={disregardingStopSign.id} label={disregardingStopSign.label} checked={disregardingStopSign.getValue() as boolean} disabled={!disregardingStopSign.getIsEnabled()} invalid={disregardingStopSign.getHasError()}
                            onChange={(checked) => binding.setValue(section.disregardingStopSign, checked)} />
                        <FFieldCheckbox id={seatBeltViolation.id} label={seatBeltViolation.label} checked={seatBeltViolation.getValue() as boolean} disabled={!seatBeltViolation.getIsEnabled()} invalid={seatBeltViolation.getHasError()}
                            onChange={(checked) => binding.setValue(section.seatBeltViolation, checked)} />
                        <FFieldCheckbox id={handsFreeViolation.id} label={handsFreeViolation.label} checked={handsFreeViolation.getValue() as boolean} disabled={!handsFreeViolation.getIsEnabled()} invalid={handsFreeViolation.getHasError()}
                            onChange={(checked) => binding.setValue(section.handsFreeViolation, checked)} />
                    </div>
                </div>
                <div className="w-100">
                    <div className="p-2">
                        <FFieldCheckbox id={disregardingTrafficSignal.id} label={disregardingTrafficSignal.label} checked={disregardingTrafficSignal.getValue() as boolean} disabled={!disregardingTrafficSignal.getIsEnabled()} invalid={disregardingTrafficSignal.getHasError()}
                            onChange={(checked) => binding.setValue(section.disregardingTrafficSignal, checked)} />
                        <FFieldCheckbox id={followingTooClose.id} label={followingTooClose.label} checked={followingTooClose.getValue() as boolean} disabled={!followingTooClose.getIsEnabled()} invalid={followingTooClose.getHasError()}
                            onChange={(checked) => binding.setValue(section.followingTooClose, checked)} />
                        <FFieldCheckbox id={changingLanesUnlawfully.id} label={changingLanesUnlawfully.label} checked={changingLanesUnlawfully.getValue() as boolean} disabled={!changingLanesUnlawfully.getIsEnabled()} invalid={changingLanesUnlawfully.getHasError()}
                            onChange={(checked) => binding.setValue(section.changingLanesUnlawfully, checked)} />
                        <FFieldCheckbox id={noRightOfWay.id} label={noRightOfWay.label} checked={noRightOfWay.getValue() as boolean} disabled={!noRightOfWay.getIsEnabled()} invalid={noRightOfWay.getHasError()}
                            onChange={(checked) => binding.setValue(section.noRightOfWay, checked)} />
                        <FFieldCheckbox id={defectiveEquipment.id} label={defectiveEquipment.label} checked={defectiveEquipment.getValue() as boolean} disabled={!defectiveEquipment.getIsEnabled()} invalid={defectiveEquipment.getHasError()}
                            onChange={(checked) => binding.setValue(section.defectiveEquipment, checked)} />
                        <FFieldCheckbox id={improperPassing.id} label={improperPassing.label} checked={improperPassing.getValue() as boolean} disabled={!improperPassing.getIsEnabled()} invalid={improperPassing.getHasError()}
                            onChange={(checked) => binding.setValue(section.improperPassing, checked)} />
                        <FFieldCheckbox id={driversLicenseViolation.id} label={driversLicenseViolation.label} checked={driversLicenseViolation.getValue() as boolean} disabled={!driversLicenseViolation.getIsEnabled()} invalid={driversLicenseViolation.getHasError()}
                            onChange={(checked) => binding.setValue(section.driversLicenseViolation, checked)} />
                        <FFieldCheckbox id={vehicleLicenseViolation.id} label={vehicleLicenseViolation.label} checked={vehicleLicenseViolation.getValue() as boolean} disabled={!vehicleLicenseViolation.getIsEnabled()} invalid={vehicleLicenseViolation.getHasError()}
                            onChange={(checked) => binding.setValue(section.vehicleLicenseViolation, checked)} />
                        <FFieldCheckbox id={pedestrian.id} label={pedestrian.label} checked={pedestrian.getValue() as boolean} disabled={!pedestrian.getIsEnabled()} invalid={pedestrian.getHasError()}
                            onChange={(checked) => binding.setValue(section.pedestrian, checked)} />
                        <FFieldCheckbox id={immigrationStop.id} label={immigrationStop.label} checked={immigrationStop.getValue() as boolean} disabled={!immigrationStop.getIsEnabled()} invalid={immigrationStop.getHasError()}
                            onChange={(checked) => binding.setValue(section.immigrationStop, checked)} />
                        <FFieldCheckbox id={other.id} label={other.label} checked={other.getValue() as boolean} disabled={!other.getIsEnabled()} invalid={other.getHasError()}
                            onChange={(checked) => binding.setValue(section.other, checked)} />
                    </div>
                </div>
            </FFormStackPanel>
            <FFieldControl label={otherSpecify.label} labelFor={otherSpecify.id} borderEdges={["left", "top", "right"]}>
                <FFieldInput
                    id={otherSpecify.id}
                    disabled={!otherSpecify.getIsEnabled()}
                    invalid={otherSpecify.getHasError()}
                    value={otherSpecify.getValue()}
                    onChange={(value) => binding.setValue(section.otherSpecify, value)}
                />
            </FFieldControl>
        </FSection>
    );
};
