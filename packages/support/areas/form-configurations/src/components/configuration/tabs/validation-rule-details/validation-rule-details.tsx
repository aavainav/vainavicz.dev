import React from "react";

import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

import { IValidationRuleRow } from "../../../../services";

interface IValidationRuleDetailsProps {
    /** The validation rule to display details for. */
    readonly rule: IValidationRuleRow;
}

export default function ValidationRuleDetails({ rule }: IValidationRuleDetailsProps): React.JSX.Element {
    return (
        <COffCanvas id="validation-rule-details">
            <COffCanvas.Header borderVisibility="visible"><h5>Rule Details</h5></COffCanvas.Header>
            <COffCanvas.Body>
                <CCard>
                    <CCard.Header>
                        <h5>{rule.field}</h5>
                        {rule.fieldKey && <small className="card-subtitle ms-2">{rule.fieldKey}</small>}
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Column auto>
                                <span className="fw-light">Rule: </span>
                            </CGrid.Column>
                            <CGrid.Column>
                                <small className="fw-bold text-secondary">{rule.rule}</small>
                            </CGrid.Column>
                            <CGrid.Column auto>
                                <span className="fw-light">Component Type: </span>
                            </CGrid.Column>
                            <CGrid.Column>
                                <small className="fw-bold text-secondary">{rule.componentType}</small>
                            </CGrid.Column>
                        </CGrid>
                    </CCard.Body>
                    <CCard.Footer>
                        <small>{rule.message}</small>
                    </CCard.Footer>
                </CCard>
            </COffCanvas.Body>
        </COffCanvas>
    );
}
