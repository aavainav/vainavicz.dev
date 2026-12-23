import { useEffect } from "react";

/** Defines what `ChangeFirst` is drawn with. */
export interface IChangeFirstProps {
    /** The change it makes as its effect runs. */
    change: () => void;
}

/** Drawn just before the component under test, it makes a change as its effect runs: after that component's first draw and before its effects listen, as the open page's effects run before the dock's. Draws nothing. */
export default function ChangeFirst({ change }: IChangeFirstProps): null {
    useEffect(() => {
        change();
    }, [change]);

    return null;
}
