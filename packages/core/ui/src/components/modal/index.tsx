import * as React from "react";

export type CModalSize = "sm" | "lg" | "xl";

/** Defines public functions for the modal component. */
export interface ICModal {
    /** The hide function for the modal. */
    hideModal(): void;
    /** The show function for the modal. */
    showModal(): void;
}

interface ICModalProps {
    /** The title of the modal. */
    readonly title: string;
    /** The size of the modal. */
    readonly size?: CModalSize;
    /** Whether the modal is persistent. */
    readonly persistent?: boolean;
    /** Whether the modal is fullscreen. */
    readonly fullscreen?: boolean;
    /** Whether the modal is shown. */
    readonly show?: boolean;
    /** Whether the modal has a backdrop. */
    readonly backdrop?: boolean;
    /** The index of the modal. */
    readonly modalIndex?: number;
    /** The actions for the modal footer. */
    readonly actions?: ICModalAction[];
    /** The close action for the modal. */
    readonly close?: ICModalCloseAction;
}

interface ICModalState {
}

/** Defines an action that will be appended to the modal footer. */
export interface ICModalAction {
    readonly title: string;
    readonly primary?: boolean;
    readonly invoke: () => Promise<ICModalResult>;
}

/** Defines a special action that will add a close 'x' button to the title bar for the modal. */
export interface ICModalCloseAction {
    readonly invoke: () => Promise<ICModalResult>;
}

/** Represents the result of a modal action. */
export interface ICModalResult {
    /** True if an action was successful and the modal should close; otherwise false to indicate the action failed and the modal will remain open. */
    readonly result: boolean;
}

export default class CModal extends React.Component<ICModalProps, ICModalState> {
    render() {
        return (
            <div>
                {/* Render your modal here */}
            </div>
        );
    }
}