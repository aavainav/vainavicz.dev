import { describe, expect, it, vi } from "vitest";

import { ObservableValue } from "../src/index";

describe("ObservableValue", () => {
    it("holds the value it is made with", () => {
        expect(new ObservableValue("name-changed", "first").value).toBe("first");
    });

    it("raises the new value once it holds it", () => {
        const name = new ObservableValue("name-changed", "first");
        const seen = vi.fn();
        name.onChanged(changed => seen(changed, name.value));

        name.set("second");

        expect(seen.mock.calls).toEqual([["second", "second"]]);
    });

    it("raises nothing when set to the value it holds", () => {
        const names = ["first"];
        const observable = new ObservableValue("names-changed", names);
        const changed = vi.fn();
        observable.onChanged(changed);

        observable.set(names);

        expect(changed).not.toHaveBeenCalled();
    });
});
