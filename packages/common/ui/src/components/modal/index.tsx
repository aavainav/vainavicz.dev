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
    readonly title?: string;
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
    /** The content rendered inside the modal. */
    readonly children?: React.ReactNode;
    /** Invoked when the modal is closed. */
    readonly onClose?: () => void;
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

const CModal = React.forwardRef<ICModal, ICModalProps>((props, ref) => {
    const [visible, setVisible] = React.useState(props.show ?? false);

    React.useImperativeHandle(ref, () => ({
        hideModal: () => setVisible(false),
        showModal: () => setVisible(true)
    }), []);

    React.useEffect(() => {
        setVisible(props.show ?? false);
    }, [props.show]);

    if (!visible) {
        return null;
    }

    const fullscreen = props.fullscreen ?? false;
    const maxWidth = fullscreen ? "100%" : props.size === "sm" ? "420px" : props.size === "xl" ? "1100px" : "720px";

    const close = async () => {
        if (props.close) {
            await props.close.invoke();
        }

        props.onClose?.();
    };

    // TODO: clean up the styling on the html elements.
    return (
        <div
            role="presentation"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 1000 + (props.modalIndex ?? 0),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "1rem",
                backgroundColor: "rgba(0, 0, 0, 0.35)"
            }}
            onClick={() => {
                if (!props.persistent) {
                    void close();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                style={{
                    width: fullscreen ? "100%" : "100%",
                    maxWidth,
                    maxHeight: fullscreen ? "100%" : "90vh",
                    overflow: "auto",
                    backgroundColor: "#fff",
                    borderRadius: "0.5rem",
                    boxShadow: "0 16px 40px rgba(0, 0, 0, 0.2)"
                }}
                onClick={event => event.stopPropagation()}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.25rem", borderBottom: "1px solid #e5e7eb" }}>
                    <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{props.title ?? "Modal"}</h3>
                    {props.close ? (
                        <button type="button" onClick={() => void close()} style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "1.25rem" }}>
                            ×
                        </button>
                    ) : null}
                </div>
                <div style={{ padding: "1.25rem" }}>{props.children}</div>
                {props.actions?.length ? (
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", padding: "1rem 1.25rem", borderTop: "1px solid #e5e7eb" }}>
                        {props.actions.map(action => (
                            <button
                                key={action.title}
                                type="button"
                                onClick={async () => {
                                    const result = await action.invoke();
                                    if (result.result) {
                                        props.onClose?.();
                                    }
                                }}
                                style={{
                                    padding: "0.5rem 0.9rem",
                                    borderRadius: "0.375rem",
                                    border: action.primary ? "none" : "1px solid #d1d5db",
                                    backgroundColor: action.primary ? "#2563eb" : "#fff",
                                    color: action.primary ? "#fff" : "#111827",
                                    cursor: "pointer"
                                }}
                            >
                                {action.title}
                            </button>
                        ))}
                    </div>
                ) : null}
            </div>
        </div>
    );
});

export default CModal;