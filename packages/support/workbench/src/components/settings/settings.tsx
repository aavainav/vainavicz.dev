import React from "react";
import { CDropdown } from "@common/ui/dist/components/dropdown";
import { CDropdownMenu } from "@common/ui/dist/components/dropdown/dropdown-menu";
import { CTooltip } from "@common/ui/dist/components/tooltip";

export default function Settings(): React.JSX.Element {
    return (
        <CTooltip text="Settings" placement="left">
            <CDropdown id="workbench-settings" icon="gear-fill">
                <CDropdown.Menu placement="left">
                    <CDropdownMenu.Item id="logout" item={{ label: "Logout", path: "/logout" }} />
                </CDropdown.Menu>
            </CDropdown>
        </CTooltip>
    );
}