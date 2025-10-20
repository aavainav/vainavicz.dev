
export interface IListener {
    (...args: any[]): void;
}

export interface IListenerHook {
    (next: Function, ...args: any[]): void;
}

/** Hooks an event and allows callback chaining. */
export function hook(on: IListener | undefined, hook: IListenerHook): IListener {
    on = on || (() => {});
    return (...args: any[]) => hook(() => on!(...args), ...args);
}
