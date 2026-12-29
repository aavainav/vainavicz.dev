import { useCallback, useSyncExternalStore } from "react";
import { IObservableValue } from "@common/event-emitter";

/** Tells React the value changed, so it reads it again. */
type NotifyStoreChange = () => void;

/** Answers the value held now, and renders again each time it changes. */
export function useObservableValue<T>(observable: IObservableValue<T>): T {
    // keyed on the observable, so React subscribes again only when it is handed another
    const subscribe = useCallback((onStoreChange: NotifyStoreChange) => {
        const listener = observable.onChanged(onStoreChange);
        return () => listener.remove();
    }, [observable]);

    return useSyncExternalStore(subscribe, () => observable.value);
}
