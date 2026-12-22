import React from "react";

/** Defines a module's switch's props. */
export interface ISwitchProps {
    /** Whether the module is set on. */
    readonly isOn: boolean;
    /** The module's name: the switch's label, and the end of its id. */
    readonly name: string;

    /** Flips the switch; none for a module always on, whose switch is drawn on and can't be pressed. */
    onToggle?: () => void;
}

/** The class of one of the switch's options; the one set is filled. */
function toOptionClass(isSet: boolean): string {
    return isSet ? "control-panel__option control-panel__option--on" : "control-panel__option";
}

/** A module's switch, drawn as the theme toggle is: On and Off side by side, the one set filled. */
export default function Switch({ isOn, name, onToggle }: ISwitchProps): React.JSX.Element {
    return (
        <button id={`control-panel-preview__switch-${name}`} type="button" className="control-panel__switch" role="switch" aria-checked={isOn} aria-label={name} disabled={!onToggle} onClick={onToggle}>
            <span className={toOptionClass(isOn)}>On</span>
            <span className={toOptionClass(!isOn)}>Off</span>
        </button>
    );
}
