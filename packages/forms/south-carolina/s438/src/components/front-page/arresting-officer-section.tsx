import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { ArrestingOfficerSectionModel } from "../../models/front-page/arresting-officer-section";

interface IArrestingOfficerSectionProps {
    readonly section: ArrestingOfficerSectionModel;
    onChange?: (section: ArrestingOfficerSectionModel) => void;
}

/** Defines the arresting officer section for the front page of the S438 citation form. */
export default function ArrestingOfficerSection({ section, onChange }: IArrestingOfficerSectionProps): React.JSX.Element {
    const name = section.getOfficerName();
    const rank = section.getOfficerRank();
    const sccjaOfficerNumber = section.getSccjaOfficerNumber();
    const bailDeposited = section.getBailDeposited();
    const dateOfArrest = section.getDateOfArrest();
    const bondAmountRequested = section.getBondAmountRequested();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={name.label} labelFor={name.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={name.id} value={name.getValue()} disabled={!name.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.officerName, name.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={rank.label} labelFor={rank.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={rank.id} value={rank.getValue()} disabled={!rank.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.officerRank, rank.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={sccjaOfficerNumber.label} labelFor={sccjaOfficerNumber.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={sccjaOfficerNumber.id} value={sccjaOfficerNumber.getValue()} disabled={!sccjaOfficerNumber.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.sccjaOfficerNumber, sccjaOfficerNumber.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={bailDeposited.label} labelFor={bailDeposited.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={bailDeposited.id} value={bailDeposited.getValue()} disabled={!bailDeposited.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.bailDeposited, bailDeposited.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={dateOfArrest.label} labelFor={dateOfArrest.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={dateOfArrest.id} value={dateOfArrest.getValue()} disabled={!dateOfArrest.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.dateOfArrest, dateOfArrest.setValue(value)))} />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={bondAmountRequested.label} labelFor={bondAmountRequested.id} borderEdges={["left", "top"]}>
                        <FFieldInput id={bondAmountRequested.id} value={bondAmountRequested.getValue()} disabled={!bondAmountRequested.getIsEnabled()} onChange={(value) => onChange?.(section.set(section.bondAmountRequested, bondAmountRequested.setValue(value)))} />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
}
