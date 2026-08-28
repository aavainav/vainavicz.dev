import React, { useMemo, useState } from "react";

import { ICsvColumn, downloadCsv, toCsv } from "@common/csv";
import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CCardBody } from "@common/ui/dist/components/card/card-body";
import { CIcon } from "@common/ui/dist/components/icon";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";
import { CTreeview, ICTreeviewNode } from "@common/ui/dist/components/treeview";

import { ValidationRuleDetails } from "./validation-rule-details";

import { IFormConfigurationPaneProps, IValidationRuleRow, ITreeviewService } from "../../../services";

const validationCsvColumns: Array<ICsvColumn<IValidationRuleRow>> = [
    { title: "Field", value: row => row.field },
    { title: "Field Key", value: row => row.fieldKey ?? "" },
    { title: "Component Type", value: row => row.componentType ?? "" },
    { title: "Rule", value: row => row.rule },
    { title: "Message", value: row => row.message }
];

export const FormConfigurationValidationTab = ({ success, errors, config, title }: IFormConfigurationPaneProps): React.JSX.Element => {
    const treeviewService = useService<ITreeviewService>(ITreeviewService);
    const nodes = useMemo(() => treeviewService.buildValidationTree(config?.components), [config, treeviewService]);
    const [selectedRule, setSelectedRule] = useState<IValidationRuleRow | undefined>(undefined);

    const handleSelectNode = (node: ICTreeviewNode): void => {
        if (node.data) setSelectedRule(node.data as IValidationRuleRow);
    };

    const handleExport = (): void => {
        const rows = treeviewService.buildValidationRows(config?.components);
        const safeTitle = title.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
        downloadCsv(toCsv(rows, validationCsvColumns), `form-configuration-validation-${safeTitle}-${new Date().toISOString().slice(0, 10)}.csv`);
    };

    if (!success) {
        return (
            <>
                {(errors ?? []).map((error, index) => (
                    <CAlert key={index} type="warning">{error.message}</CAlert>
                ))}
            </>
        );
    }

    if (nodes.length === 0) {
        return (<div className="text-muted fst-italic">No validation rules were found for this configuration.</div>);
    }

    return (
        <div className="mt-4">
            <COffCanvasContext.Provider value={{ showOffCanvas: selectedRule !== undefined, hideOffCanvas: () => setSelectedRule(undefined) }}>
                {selectedRule && <ValidationRuleDetails rule={selectedRule} />}
            </COffCanvasContext.Provider>
            <div className="d-flex justify-content-end mb-2">
                <CButton id="form-configuration-validation__export-button" type="button" variant="secondary" onClick={handleExport}>
                    <CIcon icon="download" size="sm" />
                    <span className="ms-2">Export CSV</span>
                </CButton>
            </div>
            <CCard>
                <CCardBody>
                    <CTreeview id="form-configuration-validation__treeview" nodes={nodes} onSelect={handleSelectNode} />
                </CCardBody>
            </CCard>
        </div>
    );
}
