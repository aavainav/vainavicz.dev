import React from "react";

/** Defines a body's props: a module's dot, in a faint ring. */
export interface IConstellationBodyProps {
    /** Whether main.tsx lists the module, so its dot is filled rather than hollow. */
    readonly isListed: boolean;
    /** Where it is across the chart. */
    readonly x: number;
    /** Where it is down the chart. */
    readonly y: number;
}

/** A module's dot in a faint ring: filled when main.tsx lists it, hollow when it loads only for another. */
export const ConstellationBody = ({ isListed, x, y }: IConstellationBodyProps): React.JSX.Element => {
    return (
        <>
            <circle className="constellation__body-ring" cx={x} cy={y} r={7} />
            <circle className={isListed ? "constellation__body" : "constellation__body constellation__body--needed"} cx={x} cy={y} r={3} />
        </>
    );
};
