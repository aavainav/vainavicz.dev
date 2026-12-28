import React, { useState } from "react";

/** The trial modules' demo: a button that counts, as a demo is its module at work, not a picture of it. */
export const TrialDemo = (): React.JSX.Element => {
    const [presses, setPresses] = useState(0);

    return <button type="button" className="button" onClick={() => setPresses(presses + 1)}>Pressed {presses} {presses === 1 ? "time" : "times"}</button>;
};
