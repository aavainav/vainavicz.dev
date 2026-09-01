import React from "react";
import { FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { PrimaryReasonSectionModel } from "../../models/record-page/primary-reason-section";

interface IPrimaryReasonSectionProps {
    /** The primary-reason section's current field values. */
    readonly section: PrimaryReasonSectionModel;
    /** Invoked when a field in the primary-reason section changes. */
    onChange?: (section: PrimaryReasonSectionModel) => void;
}

/** Defines the "Primary Reason for Contact" section (check only one) of the public contact/warning record. */
export const PrimaryReasonSection = ({ section, onChange }: IPrimaryReasonSectionProps): React.JSX.Element => {
    const movingViolation = section.getMovingViolation();
    const nonMovingViolation = section.getNonMovingViolation();
    const motoristAssistance = section.getMotoristAssistance();
    const bolo = section.getBolo();
    const trafficCollision = section.getTrafficCollision();
    const suspiciousActivity = section.getSuspiciousActivity();
    const otherSpecify = section.getOtherSpecify();

    return (
        <FSection>
            <div className="border border-bottom-0 border-dark text-center">
                <h6 className="mb-0">PRIMARY REASON FOR CONTACT (CHECK ONLY ONE)</h6>
            </div>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FBorder borderEdges={["left", "top"]}>
                        <div className="p-2">
                            <FFieldCheckbox id={movingViolation.id} label={movingViolation.label} type="radio" checked={movingViolation.getValue() as boolean} disabled={!movingViolation.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.movingViolation))} />
                            <FFieldCheckbox id={nonMovingViolation.id} label={nonMovingViolation.label} type="radio" checked={nonMovingViolation.getValue() as boolean} disabled={!nonMovingViolation.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.nonMovingViolation))} />
                            <FFieldCheckbox id={motoristAssistance.id} label={motoristAssistance.label} type="radio" checked={motoristAssistance.getValue() as boolean} disabled={!motoristAssistance.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.motoristAssistance))} />
                        </div>
                    </FBorder>
                </div>
                <div className="w-100">
                    <FBorder borderEdges={["top", "right"]}>
                        <div className="p-2">
                            <FFieldCheckbox id={bolo.id} label={bolo.label} type="radio" checked={bolo.getValue() as boolean} disabled={!bolo.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.bolo))} />
                            <FFieldCheckbox id={trafficCollision.id} label={trafficCollision.label} type="radio" checked={trafficCollision.getValue() as boolean} disabled={!trafficCollision.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.trafficCollision))} />
                            <FFieldCheckbox id={suspiciousActivity.id} label={suspiciousActivity.label} type="radio" checked={suspiciousActivity.getValue() as boolean} disabled={!suspiciousActivity.getIsEnabled()}
                                onChange={() => onChange?.(section.selectReason(section.suspiciousActivity))} />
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
