import React from "react";
import { CDropdown } from "@common/ui/dist/components/dropdown";
import { CDropdownMenu } from "@common/ui/dist/components/dropdown/dropdown-menu";

export default function Settings(): React.JSX.Element {
    return (
        <CDropdown id="workbench-settings" icon="gear">
            <CDropdown.Menu>
                <CDropdownMenu.Item id="logout" item={{ label: "Logout", path: "/logout" }} />
            </CDropdown.Menu>
        </CDropdown>
    );
}