import React from "react";

interface IDayNightModeOptionProps {
    readonly className?: string;
}

/** Defines the day/night mode option. This will change the ui report viewer to dark or light. */
export const DayNightModeOption = ({ className }: IDayNightModeOptionProps): React.JSX.Element => {
    return (
        <button id="day-night-mode-button" className={["btn", "btn-light", className].filter(Boolean).join(" ")} type="button">
            <i className="bi bi-moon-stars" />
        </button>
    );
}
