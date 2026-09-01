import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { RouteSectionModel } from "../../models/record-page/route-section";

interface IRouteSectionProps {
    /** The route section's current field values. */
    readonly section: RouteSectionModel;
    /** Invoked when a field in the route section changes. */
    onChange?: (section: RouteSectionModel) => void;
}

/** Defines the route section of the public contact/warning record. */
export const RouteSection = ({ section, onChange }: IRouteSectionProps): React.JSX.Element => {
    const type = section.getType();
    const numberOrName = section.getNumberOrName();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-50">
                    <FFieldControl label={type.label} labelFor={type.id} borderEdges={["left", "top"]}>
                        <FFieldInput
                            id={type.id}
                            disabled={!type.getIsEnabled()}
                            invalid={type.getHasError()}
                            value={type.getValue()}
                            onChange={(value) => onChange?.(section.set(section.type, type.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={numberOrName.label} labelFor={numberOrName.id} borderEdges={["top", "right"]}>
                        <FFieldInput
                            id={numberOrName.id}
                            disabled={!numberOrName.getIsEnabled()}
                            invalid={numberOrName.getHasError()}
                            value={numberOrName.getValue()}
                            onChange={(value) => onChange?.(section.set(section.numberOrName, numberOrName.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
};
