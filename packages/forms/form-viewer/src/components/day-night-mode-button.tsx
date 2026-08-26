import React from "react";

interface IDayNightModeButtonProps {
    readonly className?: string;
}

export default function DayNightModeButton({ className }: IDayNightModeButtonProps): React.JSX.Element {
    return (
        <button id="day-night-mode-button" className={["btn", "btn-light", className].filter(Boolean).join(" ")} type="button">
            <i className="bi bi-moon-stars" />
        </button>
    );
}
