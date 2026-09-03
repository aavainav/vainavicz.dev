import React from "react";
import { ISectionBinding, FFieldControl, FFieldInput, FFormStackPanel, FSection } from "@forms/core";

import { StopSectionModel } from "../../models/record-page/stop-section";

interface IStopSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<StopSectionModel>;
}

/** Defines the stop section (CTY/Date/Time/CAD Call Number) of the public contact/warning record. */
export const StopSection = ({ binding }: IStopSectionProps): React.JSX.Element => {
    const section = binding.get();
    const county = section.getCounty();
    const date = section.getDate();
    const time = section.getTime();
    const cadCallNumber = section.getCadCallNumber();

    return (
        <FSection>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={75} label={county.label} labelFor={county.id} borderEdges={["top", "bottom"]}>
                    <FFieldInput
                        id={county.id}
                        disabled={!county.getIsEnabled()}
                        invalid={county.getHasError()}
                        value={county.getValue()}
                        onChange={(value) => binding.setValue(section.county, value)}
                    />
                </FFieldControl>
                <FFieldControl width={178} label={date.label} labelFor={date.id} borderEdges={["left", "top", "bottom"]}>
                    <FFieldInput
                        type="date"
                        id={date.id}
                        disabled={!date.getIsEnabled()}
                        invalid={date.getHasError()}
                        value={date.getValue()}
                        onChange={(value) => binding.setValue(section.date, value)}
                    />
                </FFieldControl>
                <FFieldControl width={130} label={time.label} labelFor={time.id} borderEdges={["left", "top", "bottom"]}>
                    <FFieldInput
                        id={time.id}
                        disabled={!time.getIsEnabled()}
                        invalid={time.getHasError()}
                        value={time.getValue()}
                        onChange={(value) => binding.setValue(section.time, value)}
                    />
                </FFieldControl>
                <FFieldControl width={205} label={cadCallNumber.label} labelFor={cadCallNumber.id} borderEdges={["left", "top", "bottom"]}>
                    <FFieldInput
                        id={cadCallNumber.id}
                        disabled={!cadCallNumber.getIsEnabled()}
                        invalid={cadCallNumber.getHasError()}
                        value={cadCallNumber.getValue()}
                        onChange={(value) => binding.setValue(section.cadCallNumber, value)}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
