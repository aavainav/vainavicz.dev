import React, { useState } from "react";

/** The trial modules' demo: a button that counts, as a demo is its module at work, not a picture of it; and one that breaks it, to see what the page does then. */
export const TrialDemo = (): React.JSX.Element => {
    const [isBroken, setIsBroken] = useState(false);
    const [presses, setPresses] = useState(0);

    if (isBroken) {
        throw new Error("This trial demo was told to break.");
    }

    return (
        <>
            <button type="button" className="button" onClick={() => setPresses(presses + 1)}>Pressed {presses} {presses === 1 ? "time" : "times"}</button>{" "}
            <button type="button" className="button" onClick={() => setIsBroken(true)}>Break it</button>
        </>
    );
};
