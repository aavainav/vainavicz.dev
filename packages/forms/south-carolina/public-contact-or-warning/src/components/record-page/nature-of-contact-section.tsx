import React from "react";
import { FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { NatureOfContactSectionModel } from "../../models/record-page/nature-of-contact-section";

interface INatureOfContactSectionProps {
    /** The nature-of-contact section's current field values. */
    readonly section: NatureOfContactSectionModel;
    /** Invoked when a field in the nature-of-contact section changes. */
    onChange?: (section: NatureOfContactSectionModel) => void;
}

/** Defines the "Nature of Contact" section (check all that apply) of the public contact/warning record. */
export const NatureOfContactSection = ({ section, onChange }: INatureOfContactSectionProps): React.JSX.Element => {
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
            <div className="border border-bottom-0 border-dark text-center">
                <h6 className="mb-0">NATURE OF CONTACT</h6>
            </div>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FBorder borderEdges={["left", "top"]}>
                        <div className="p-2">
                            <FFieldCheckbox id={speeding.id} label={speeding.label} checked={speeding.getValue() as boolean} disabled={!speeding.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.speeding, speeding.setValue(checked)))} />
                            <FFieldCheckbox id={contactOnly.id} label={contactOnly.label} checked={contactOnly.getValue() as boolean} disabled={!contactOnly.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.contactOnly, contactOnly.setValue(checked)))} />
                            <FFieldCheckbox id={improperLaneUse.id} label={improperLaneUse.label} checked={improperLaneUse.getValue() as boolean} disabled={!improperLaneUse.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.improperLaneUse, improperLaneUse.setValue(checked)))} />
                            <FFieldCheckbox id={failureToDimLights.id} label={failureToDimLights.label} checked={failureToDimLights.getValue() as boolean} disabled={!failureToDimLights.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.failureToDimLights, failureToDimLights.setValue(checked)))} />
                            <FFieldCheckbox id={improperBacking.id} label={improperBacking.label} checked={improperBacking.getValue() as boolean} disabled={!improperBacking.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.improperBacking, improperBacking.setValue(checked)))} />
                            <FFieldCheckbox id={improperLights.id} label={improperLights.label} checked={improperLights.getValue() as boolean} disabled={!improperLights.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.improperLights, improperLights.setValue(checked)))} />
                            <FFieldCheckbox id={improperTurn.id} label={improperTurn.label} checked={improperTurn.getValue() as boolean} disabled={!improperTurn.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.improperTurn, improperTurn.setValue(checked)))} />
                            <FFieldCheckbox id={disregardingStopSign.id} label={disregardingStopSign.label} checked={disregardingStopSign.getValue() as boolean} disabled={!disregardingStopSign.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.disregardingStopSign, disregardingStopSign.setValue(checked)))} />
                            <FFieldCheckbox id={seatBeltViolation.id} label={seatBeltViolation.label} checked={seatBeltViolation.getValue() as boolean} disabled={!seatBeltViolation.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.seatBeltViolation, seatBeltViolation.setValue(checked)))} />
                            <FFieldCheckbox id={handsFreeViolation.id} label={handsFreeViolation.label} checked={handsFreeViolation.getValue() as boolean} disabled={!handsFreeViolation.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.handsFreeViolation, handsFreeViolation.setValue(checked)))} />
                        </div>
                    </FBorder>
                </div>
                <div className="w-100">
                    <FBorder borderEdges={["top", "right"]}>
                        <div className="p-2">
                            <FFieldCheckbox id={disregardingTrafficSignal.id} label={disregardingTrafficSignal.label} checked={disregardingTrafficSignal.getValue() as boolean} disabled={!disregardingTrafficSignal.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.disregardingTrafficSignal, disregardingTrafficSignal.setValue(checked)))} />
                            <FFieldCheckbox id={followingTooClose.id} label={followingTooClose.label} checked={followingTooClose.getValue() as boolean} disabled={!followingTooClose.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.followingTooClose, followingTooClose.setValue(checked)))} />
                            <FFieldCheckbox id={changingLanesUnlawfully.id} label={changingLanesUnlawfully.label} checked={changingLanesUnlawfully.getValue() as boolean} disabled={!changingLanesUnlawfully.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.changingLanesUnlawfully, changingLanesUnlawfully.setValue(checked)))} />
                            <FFieldCheckbox id={noRightOfWay.id} label={noRightOfWay.label} checked={noRightOfWay.getValue() as boolean} disabled={!noRightOfWay.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.noRightOfWay, noRightOfWay.setValue(checked)))} />
                            <FFieldCheckbox id={defectiveEquipment.id} label={defectiveEquipment.label} checked={defectiveEquipment.getValue() as boolean} disabled={!defectiveEquipment.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.defectiveEquipment, defectiveEquipment.setValue(checked)))} />
                            <FFieldCheckbox id={improperPassing.id} label={improperPassing.label} checked={improperPassing.getValue() as boolean} disabled={!improperPassing.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.improperPassing, improperPassing.setValue(checked)))} />
                            <FFieldCheckbox id={driversLicenseViolation.id} label={driversLicenseViolation.label} checked={driversLicenseViolation.getValue() as boolean} disabled={!driversLicenseViolation.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.driversLicenseViolation, driversLicenseViolation.setValue(checked)))} />
                            <FFieldCheckbox id={vehicleLicenseViolation.id} label={vehicleLicenseViolation.label} checked={vehicleLicenseViolation.getValue() as boolean} disabled={!vehicleLicenseViolation.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.vehicleLicenseViolation, vehicleLicenseViolation.setValue(checked)))} />
                            <FFieldCheckbox id={pedestrian.id} label={pedestrian.label} checked={pedestrian.getValue() as boolean} disabled={!pedestrian.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.pedestrian, pedestrian.setValue(checked)))} />
                            <FFieldCheckbox id={immigrationStop.id} label={immigrationStop.label} checked={immigrationStop.getValue() as boolean} disabled={!immigrationStop.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.immigrationStop, immigrationStop.setValue(checked)))} />
                            <FFieldCheckbox id={other.id} label={other.label} checked={other.getValue() as boolean} disabled={!other.getIsEnabled()}
                                onChange={(checked) => onChange?.(section.set(section.other, other.setValue(checked)))} />
                        </div>
                    </FBorder>
                </div>
            </FFormStackPanel>
            <FFieldControl label={otherSpecify.label} labelFor={otherSpecify.id} borderEdges={["left", "top", "right"]}>
                <FFieldInput
                    id={otherSpecify.id}
                    disabled={!otherSpecify.getIsEnabled()}
                    invalid={otherSpecify.getHasError()}
                    value={otherSpecify.getValue()}
                    onChange={(value) => onChange?.(section.set(section.otherSpecify, otherSpecify.setValue(value)))}
                />
            </FFieldControl>
        </FSection>
    );
};
