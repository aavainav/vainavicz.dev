import React from "react";
import { FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";
import { StopSectionModel } from "../../models/record-page/stop-section";

interface IStopSectionProps {
    /** The stop section's current field values. */
    readonly section: StopSectionModel;
    /** Invoked when a field in the stop section changes. */
    onChange?: (section: StopSectionModel) => void;
}

/** Defines the stop section (CTY/Date/Time/CAD Call Number) of the public contact/warning record. */
export const StopSection = ({ section, onChange }: IStopSectionProps): React.JSX.Element => {
    const county = section.getCounty();
    const date = section.getDate();
    const time = section.getTime();
    const cadCallNumber = section.getCadCallNumber();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <div className="w-50">
                    <FFieldControl label={county.label} labelFor={county.id} borderEdges={["top", "bottom"]}>
                        <FFieldInput
                            id={county.id}
                            disabled={!county.getIsEnabled()}
                            invalid={county.getHasError()}
                            value={county.getValue()}
                            onChange={(value) => onChange?.(section.set(section.county, county.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={date.label} labelFor={date.id} borderEdges={["left", "top", "bottom"]}>
                        <FFieldInput
                            type="date"
                            id={date.id}
                            disabled={!date.getIsEnabled()}
                            invalid={date.getHasError()}
                            value={date.getValue()}
                            onChange={(value) => onChange?.(section.set(section.date, date.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-50">
                    <FFieldControl label={time.label} labelFor={time.id} borderEdges={["left", "top", "bottom"]}>
                        <FFieldInput
                            id={time.id}
                            disabled={!time.getIsEnabled()}
                            invalid={time.getHasError()}
                            value={time.getValue()}
                            onChange={(value) => onChange?.(section.set(section.time, time.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
                <div className="w-100">
                    <FFieldControl label={cadCallNumber.label} labelFor={cadCallNumber.id} borderEdges={["left", "top", "bottom"]}>
                        <FFieldInput
                            id={cadCallNumber.id}
                            disabled={!cadCallNumber.getIsEnabled()}
                            invalid={cadCallNumber.getHasError()}
                            value={cadCallNumber.getValue()}
                            onChange={(value) => onChange?.(section.set(section.cadCallNumber, cadCallNumber.setValue(value)))}
                        />
                    </FFieldControl>
                </div>
            </FFormStackPanel>
        </FSection>
    );
};
