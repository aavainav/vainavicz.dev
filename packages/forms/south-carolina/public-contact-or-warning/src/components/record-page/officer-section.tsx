import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { OfficerSectionModel } from "../../models/record-page/officer-section";

interface IOfficerSectionProps {
    /** The officer section's current field values. */
    readonly section: OfficerSectionModel;
    /** Invoked when a field in the officer section changes. */
    onChange?: (section: OfficerSectionModel) => void;
}

/** Defines the officer section of the public contact/warning record. */
export const OfficerSection = ({ section, onChange }: IOfficerSectionProps): React.JSX.Element => {
    const issuedBy = section.getIssuedBy();
    const rank = section.getRank();
    const scCjaNumber = section.getScCjaNumber();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-100">
                    <FFieldControl label={issuedBy.label} labelFor={issuedBy.id} borderEdges={["top", "bottom"]}>
                        <FFieldInput
                            id={issuedBy.id}
                            disabled={!issuedBy.getIsEnabled()}
                            invalid={issuedBy.getHasError()}
                            value={issuedBy.getValue()}
                            onChange={(value) => onChange?.(section.set(section.issuedBy, issuedBy.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={rank.label} labelFor={rank.id} borderEdges={["left", "top", "bottom"]}>
                        <FFieldInput
                            id={rank.id}
                            disabled={!rank.getIsEnabled()}
                            invalid={rank.getHasError()}
                            value={rank.getValue()}
                            onChange={(value) => onChange?.(section.set(section.rank, rank.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={scCjaNumber.label} labelFor={scCjaNumber.id} borderEdges={["left", "top", "bottom"]}>
                        <FFieldInput
                            id={scCjaNumber.id}
                            disabled={!scCjaNumber.getIsEnabled()}
                            invalid={scCjaNumber.getHasError()}
                            value={scCjaNumber.getValue()}
                            onChange={(value) => onChange?.(section.set(section.scCjaNumber, scCjaNumber.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
};
