import { act, createElement, useEffect, Fragment } from "react";
import { describe, expect, it } from "vitest";
import { EventEmitter, IObservableValue, ObservableValue } from "@common/event-emitter";
import { renderHook } from "@common/testing";

import { useObservableValue } from "../src";

/** Defines the change `ChangeFirst` makes. */
interface IChangeFirstProps {
    /** Makes the change, as its effect runs. */
    change: () => void;
}

/** Drawn just before the hook, it makes a change as its effect runs: after the hook's first draw, and before the hook listens. */
const ChangeFirst = ({ change }: IChangeFirstProps): null => {
    useEffect(() => change(), [change]);
    return null;
};

describe("useObservableValue", () => {
    it("answers the value held", () => {
        const names = new ObservableValue<string[]>("names-changed", ["first"]);

        const hook = renderHook(() => useObservableValue(names));

        expect(hook.result.current).toBe(names.value);
    });

    it("answers the new value once it changes", () => {
        const names = new ObservableValue<string[]>("names-changed", ["first"]);
        const hook = renderHook(() => useObservableValue(names));

        act(() => names.set(["first", "second"]));

        expect(hook.result.current).toEqual(["first", "second"]);
    });

    it("catches up with a value that changed after the first draw, before it listened", () => {
        const name = new ObservableValue("name-changed", "first");
        const change = (): void => name.set("second");

        const { result } = renderHook(() => useObservableValue(name), probe => createElement(Fragment, undefined, createElement(ChangeFirst, { change }), probe));

        expect(result.current).toBe("second");
    });

    it("subscribes once, and stops listening on unmount", () => {
        const changed = new EventEmitter<string>("name-changed");
        const name: IObservableValue<string> = { onChanged: changed.event, value: "first" };
        const hook = renderHook(() => useObservableValue(name));

        hook.rerender();
        expect(changed.count).toBe(1);

        hook.unmount();
        expect(changed.count).toBe(0);
    });

    it("follows the observable it is handed now when given another", () => {
        const first = new ObservableValue("first-changed", "first");
        const second = new ObservableValue("second-changed", "second");
        const hook = renderHook(() => useObservableValue(first));

        hook.rerender(() => useObservableValue(second));
        expect(hook.result.current).toBe("second");

        act(() => second.set("changed"));
        expect(hook.result.current).toBe("changed");
    });
});
