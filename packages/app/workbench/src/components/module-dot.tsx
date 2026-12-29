import React from "react";

/** Defines the props of a module's dot. */
export interface IModuleDotProps {
    /** Which of the site's ten module colours it is drawn in, from `0` to `9`. */
    readonly tone: number;
}

/** A dot in a module's colour. It says nothing to a screen reader, so whatever draws it names the module. */
export const ModuleDot = ({ tone }: IModuleDotProps): React.JSX.Element => <span className={`module-dot module-dot--${tone}`} aria-hidden="true" />;
