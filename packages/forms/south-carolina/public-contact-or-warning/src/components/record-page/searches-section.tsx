import React from "react";
import { FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { SearchesSectionModel } from "../../models/record-page/searches-section";

interface ISearchesSectionProps {
    /** The searches section's current field values. */
    readonly section: SearchesSectionModel;
    /** Invoked when a field in the searches section changes. */
    onChange?: (section: SearchesSectionModel) => void;
}

/** Defines the "Searches" section of the public contact/warning record. */
export const SearchesSection = ({ section, onChange }: ISearchesSectionProps): React.JSX.Element => {
    const ofDriver = section.getOfDriver();
    const ofPedestrian = section.getOfPedestrian();
    const ofVehicle = section.getOfVehicle();
    const ofPassenger = section.getOfPassenger();

    const consentRequestedYes = section.getConsentRequestedYes();
    const consentRequestedNo = section.getConsentRequestedNo();
    const consentGivenYes = section.getConsentGivenYes();
    const consentGivenNo = section.getConsentGivenNo();

    const madeByConsent = section.getMadeByConsent();
    const incidentToArrest = section.getIncidentToArrest();
    const inventoryVehicleTowed = section.getInventoryVehicleTowed();
    const probableCause = section.getProbableCause();
    const basisOtherSpecify = section.getBasisOtherSpecify();

    return (
        <FSection>
            <div className="border border-bottom-0 border-dark text-center">
                <h6 className="mb-0">SEARCHES (CHECK ALL THAT APPLY)</h6>
            </div>
            <FBorder borderEdges={["left", "top", "right"]}>
                <div className="d-flex justify-content-evenly p-2">
                    <FFieldCheckbox id={ofDriver.id} label={ofDriver.label} checked={ofDriver.getValue() as boolean} disabled={!ofDriver.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.ofDriver, ofDriver.setValue(checked)))} />
                    <FFieldCheckbox id={ofPedestrian.id} label={ofPedestrian.label} checked={ofPedestrian.getValue() as boolean} disabled={!ofPedestrian.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.ofPedestrian, ofPedestrian.setValue(checked)))} />
                    <FFieldCheckbox id={ofVehicle.id} label={ofVehicle.label} checked={ofVehicle.getValue() as boolean} disabled={!ofVehicle.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.ofVehicle, ofVehicle.setValue(checked)))} />
                    <FFieldCheckbox id={ofPassenger.id} label={ofPassenger.label} checked={ofPassenger.getValue() as boolean} disabled={!ofPassenger.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.ofPassenger, ofPassenger.setValue(checked)))} />
                </div>
            </FBorder>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FBorder borderEdges={["left", "top"]}>
                        <div className="p-2">
                            <span className="fs-6">CONSENT SEARCH REQUESTED</span>
                            <div className="d-flex justify-content-evenly">
                                <FFieldCheckbox id={consentRequestedYes.id} label={consentRequestedYes.label} type="radio" checked={consentRequestedYes.getValue() as boolean} disabled={!consentRequestedYes.getIsEnabled()}
                                    onChange={() => onChange?.(section.selectConsentRequested(section.consentRequestedYes))} />
                                <FFieldCheckbox id={consentRequestedNo.id} label={consentRequestedNo.label} type="radio" checked={consentRequestedNo.getValue() as boolean} disabled={!consentRequestedNo.getIsEnabled()}
                                    onChange={() => onChange?.(section.selectConsentRequested(section.consentRequestedNo))} />
                            </div>
                        </div>
                    </FBorder>
                </div>
                <div className="w-100">
                    <FBorder borderEdges={["top", "right"]}>
                        <div className="p-2">
                            <span className="fs-6">CONSENT GIVEN</span>
                            <div className="d-flex justify-content-evenly">
                                <FFieldCheckbox id={consentGivenYes.id} label={consentGivenYes.label} type="radio" checked={consentGivenYes.getValue() as boolean} disabled={!consentGivenYes.getIsEnabled()}
                                    onChange={() => onChange?.(section.selectConsentGiven(section.consentGivenYes))} />
                                <FFieldCheckbox id={consentGivenNo.id} label={consentGivenNo.label} type="radio" checked={consentGivenNo.getValue() as boolean} disabled={!consentGivenNo.getIsEnabled()}
                                    onChange={() => onChange?.(section.selectConsentGiven(section.consentGivenNo))} />
                            </div>
                        </div>
                    </FBorder>
                </div>
            </FFormStackPanel>
            <FBorder borderEdges={["left", "top", "right"]}>
                <div className="d-flex justify-content-evenly p-2">
                    <FFieldCheckbox id={madeByConsent.id} label={madeByConsent.label} checked={madeByConsent.getValue() as boolean} disabled={!madeByConsent.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.madeByConsent, madeByConsent.setValue(checked)))} />
                    <FFieldCheckbox id={incidentToArrest.id} label={incidentToArrest.label} checked={incidentToArrest.getValue() as boolean} disabled={!incidentToArrest.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.incidentToArrest, incidentToArrest.setValue(checked)))} />
                    <FFieldCheckbox id={inventoryVehicleTowed.id} label={inventoryVehicleTowed.label} checked={inventoryVehicleTowed.getValue() as boolean} disabled={!inventoryVehicleTowed.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.inventoryVehicleTowed, inventoryVehicleTowed.setValue(checked)))} />
                    <FFieldCheckbox id={probableCause.id} label={probableCause.label} checked={probableCause.getValue() as boolean} disabled={!probableCause.getIsEnabled()}
                        onChange={(checked) => onChange?.(section.set(section.probableCause, probableCause.setValue(checked)))} />
                </div>
            </FBorder>
            <FFieldControl label={basisOtherSpecify.label} labelFor={basisOtherSpecify.id}>
                <FFieldInput
                    id={basisOtherSpecify.id}
                    disabled={!basisOtherSpecify.getIsEnabled()}
                    invalid={basisOtherSpecify.getHasError()}
                    value={basisOtherSpecify.getValue()}
                    onChange={(value) => onChange?.(section.set(section.basisOtherSpecify, basisOtherSpecify.setValue(value)))}
                />
            </FFieldControl>
        </FSection>
    );
};
