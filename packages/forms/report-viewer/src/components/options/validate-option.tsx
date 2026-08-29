import React, { useMemo } from "react";
import { useService } from "@common/react";
import { FormModel, IRulesManager } from "@forms/core";

import { CButton } from "@common/ui/dist/components/button";
import { CIcon } from "@common/ui/dist/components/icon";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { IAlertService, IRulesManagerFactory } from "../../services";

interface IValidateOptionProps {
    readonly form: FormModel;
}

/** Defines the option for validating the current report. */
export const ValidateOption = ({ form }: IValidateOptionProps): React.JSX.Element => {
    const rulesManagerFactory = useService<IRulesManagerFactory>(IRulesManagerFactory);
    const alertService = useService<IAlertService>(IAlertService);

    const rulesManager = useMemo<IRulesManager>(
        () => rulesManagerFactory.create(form),
        [form, rulesManagerFactory]
    );

    const handleValidate = (): void => {
        rulesManager.validate();

        const violations = rulesManager.getViolationCollection().getViolations();
        alertService.showAlert(
            violations.length === 0
                ? { type: "success", message: "No validation issues found." }
                : { type: "danger", message: `${violations.length} validation issue(s) found.` }
        );
    };

    return (
        <>
            <CTooltip text="Validate" placement="top">
                <CButton id="validate-button" variant="light" type="button" onClick={handleValidate}>
                    <CIcon icon="shield-check" />
                </CButton>
            </CTooltip>
        </>
    );
}
