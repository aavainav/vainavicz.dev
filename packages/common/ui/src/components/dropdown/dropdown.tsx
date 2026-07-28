import React, { useState } from "react";

import { CButton } from "../button";
import { CDropdownContext } from "./context";
import { CDropdownMenu } from "./dropdown-menu";
import { CIcon } from "../icon";

export type ICDropdownType = "button" | "input";

interface ICDropdownProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** An optional icon to be displayed for the dropdown. */
    readonly icon?: string;
    /** An optional label to display for the dropdown. */
    readonly label?: string;
}

interface ICDropdownState {
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default function CDropdown({ id, icon, label, children }: React.PropsWithChildren<ICDropdownProps>): React.JSX.Element {
    const [state, setState] = useState<ICDropdownState>({ show: false });

    const onClose = () => {
        setState({ show: false });
    };

    const toggleMenu = () => {
        setState({ show: !state.show });
    };

    return (
        <CDropdownContext.Provider value={{ show: state.show, onClose, toggleMenu }}>
            <div id={`${id}-dropdown`} className="dropdown">
                <CButton 
                    id={`${id}-dropdown__button`}
                    type="button"
                    variant="none"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={toggleMenu}
                >
                    {icon && <CIcon icon={icon} />}
                    {label && label}
                </CButton>
                {children}               
            </div>
        </CDropdownContext.Provider>
    );
}

CDropdown.Menu = CDropdownMenu;