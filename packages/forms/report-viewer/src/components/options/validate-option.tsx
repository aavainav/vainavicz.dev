import React, { useMemo, useState } from "react";
import { useService } from "@common/react";
import { FormModel, IRulesManager, IRuleViolation } from "@forms/core";

import { CButton } from "@common/ui/dist/components/button";
import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { Validation } from "../validation";
import { IAlertService, IRulesManagerFactory } from "../../services";

interface IValidateOptionProps<TForm extends FormModel> {
    readonly form: TForm;
    onChange?: (form: TForm) => void;
}

/** Defines the option for validating the current report. */
export const ValidateOption = <TForm extends FormModel>({ form, onChange }: IValidateOptionProps<TForm>): React.JSX.Element => {
    const rulesManagerFactory = useService<IRulesManagerFactory>(IRulesManagerFactory);
    const alertService = useService<IAlertService>(IAlertService);

    const [violations, setViolations] = useState<Array<IRuleViolation>>([]);
    const [showViolations, setShowViolations] = useState(false);

    const rulesManager = useMemo<IRulesManager>(
        () => rulesManagerFactory.create(form, form.getRuleCollection()),
        [form, rulesManagerFactory]
    );

    const handleValidate = (): void => {
        rulesManager.validate();

        const violationCollection = rulesManager.getViolationCollection();
        const result = violationCollection.getViolations();
        setViolations(result);
        if (result.length > 0) setShowViolations(true);

        onChange?.(form.validate(violationCollection));

        alertService.showAlert(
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
