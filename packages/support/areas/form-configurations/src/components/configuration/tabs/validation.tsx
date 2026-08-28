import React, { useMemo } from "react";

import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CCard } from "@common/ui/dist/components/card";
import { CCardBody } from "@common/ui/dist/components/card/card-body";
import { CTreeview } from "@common/ui/dist/components/treeview";

import { IFormConfigurationPaneProps, ITreeviewService } from "../../../services";

export const FormConfigurationValidationTab = ({ success, errors, config }: IFormConfigurationPaneProps): React.JSX.Element => {
    const treeviewService = useService<ITreeviewService>(ITreeviewService);
    const nodes = useMemo(() => treeviewService.buildValidationTree(config?.components), [config, treeviewService]);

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
            <span>{}</span>
            <CCard>
                <CCardBody>
                    <CTreeview id="form-configuration-validation__treeview" nodes={nodes} />
                </CCardBody>
            </CCard>
        </div>
        
    );
}
