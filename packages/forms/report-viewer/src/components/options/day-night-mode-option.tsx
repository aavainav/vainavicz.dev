import React from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CIcon } from "@common/ui/dist/components/icon";
import { CTooltip } from "@common/ui/dist/components/tooltip";

/** Defines the day/night mode option. This will change the ui report viewer to dark or light. */
export const DayNightModeOption = (): React.JSX.Element => {
    return (
        <>
            <CTooltip text="Toggle day/night mode" placement="top">
                <CButton id="day-night-mode-button" variant="light" type="button">
                    <CIcon icon="moon-stars" />
                </CButton>
            </CTooltip>
        </>
    );
}
