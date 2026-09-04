import React, { useCallback, useEffect, useMemo } from "react";
import { useService } from "@common/react";
import { ControllerManager, IControllerManager, useFormController } from "@forms/core";

import { ModalManager } from "./modal";
import { ReportViewerOptions } from "./report-viewer-options";
import { IInitialForm, IModalService } from "../services";

interface IReportViewerFormProps {
    /** The controllers to use for the form; when omitted a set is created and owned here. Supply this when something rendered outside the form, such as a panel of draggable items, needs the same controllers. */
    readonly controllers?: IControllerManager;
    readonly initialForm: IInitialForm;
    readonly isReadOnly: boolean;
    /** Whether the options bar is rendered beneath the form. */
    readonly showOptions?: boolean;
}

/** Renders a loaded form, owning the controllers that drive it. Both the report viewer and the report viewer panel render this, so the two wire a form up identically. */
export function ReportViewerForm({ controllers, initialForm, isReadOnly, showOptions }: IReportViewerFormProps): React.JSX.Element {
    const modalService = useService<IModalService>(IModalService);

    // the manager is keyed on the loaded form rather than the form model, which the form controller now owns and
    // replaces on every edit. it holds only in-memory state, so it is left to be collected when this unmounts rather
    // than disposed from an effect cleanup, which strict mode would run while this memo survives.
    const ownedControllers = useMemo(() => controllers ? undefined : new ControllerManager(), [controllers, initialForm]);
    const formControllers = controllers ?? ownedControllers!;

    // read-only is applied before the form is loaded so it is the form's initial state rather than a first edit;
    // setReadOnly preserves the form's id, so this does not read as a different form to the controller
    const initialState = useMemo(() => isReadOnly ? initialForm.form.setReadOnly() : initialForm.form, [initialForm, isReadOnly]);

    const controller = useFormController(formControllers, initialState);

    const confirmDeletePage = useCallback(() => new Promise<boolean>(resolve =>
        modalService.showConfirmModal({
            message: "Are you sure you want to delete this page?",
            onCancel: async () => resolve(false),
            onConfirm: async () => resolve(true)
        })), [modalService]);

    useEffect(() => {
        controller.setConfirmDeletePage(confirmDeletePage);

        // only the policy is cleared, which this effect re-establishes when strict mode remounts it; the controller
        // itself is not disposed, since the memo above would not create another one
        return () => controller.setConfirmDeletePage(undefined);
    }, [controller, confirmDeletePage]);

    return (
        <>
            <initialForm.Component controllers={formControllers} isReadOnly={isReadOnly} />
            {showOptions && <ReportViewerOptions catalogItem={initialForm.catalogItem} controllers={formControllers} />}
            <ModalManager />
        </>
    );
}
