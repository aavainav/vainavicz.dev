import React from "react";
import { IFormInstance } from "@api/ethos";

import { CGrid } from "@common/ui/dist/components/grid";
import { CContainer } from "@common/ui/dist/components/container";

interface ICompanionPaneProps {
    /** The companion data to display in the tab pane. */
    readonly companion: IFormInstance;
}

/** Defines the companion pane component. This is a component that will be displayed inside the companions navtab. */
export const CompanionPane = ({ companion }: ICompanionPaneProps): React.JSX.Element => {
    return (
        <CContainer>
            <CGrid>
                <CGrid.Row>
                    <CGrid.Column>
                        <h5>Companion</h5>
                        <hr />
                    </CGrid.Column>
                </CGrid.Row>
                <CGrid.Row>
                    <CGrid.Column>
                        
                    </CGrid.Column>
                </CGrid.Row>
            </CGrid>
        </CContainer>
    );
}