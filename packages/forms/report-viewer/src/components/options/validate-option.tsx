import React, { useState } from "react";
import { useService } from "@common/react";
import { IControllerManager, IRuleViolation } from "@forms/core";

import { CButton } from "@common/ui/dist/components/button";
import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { Validation } from "../validation";
import { INotificationService } from "../../services";

interface IValidateOptionProps {
    /** The controllers belonging to the form being validated. */
    readonly controllers: IControllerManager;
}

/** Defines the option for validating the current report. */
export const ValidateOption = ({ controllers }: IValidateOptionProps): React.JSX.Element => {
    const notificationService = useService<INotificationService>(INotificationService);

    const [violations, setViolations] = useState<Array<IRuleViolation>>([]);
    const [showViolations, setShowViolations] = useState(false);

    const handleValidate = (): void => {
        const formController = controllers.getFormController();

        // the rules controller is cached by the manager and reads the current form, so its violations survive edits
        const rulesController = controllers.getRulesController();
        rulesController.validate();

        const violationCollection = rulesController.getViolationCollection();
        const result = violationCollection.getViolations();
        setViolations(result);
        if (result.length > 0) setShowViolations(true);

        formController.update(form => form.validate(violationCollection));

        notificationService.showNotification(
            result.length === 0
                ? { type: "success", message: "No validation issues found." }
                : { type: "danger", message: `${result.length} validation issue(s) found.` }
        );
    };

    return (
        <>
            <CTooltip text="Validate" placement="top">
                <CButton id="validate-button" variant="light" type="button" onClick={handleValidate}>
                    <CIcon icon="shield-check" />
                </CButton>
            </CTooltip>
            <COffCanvasContext.Provider value={{ showOffCanvas: showViolations, hideOffCanvas: () => setShowViolations(false) }}>
                <Validation violations={violations} />
            </COffCanvasContext.Provider>
        </>
    );
}
