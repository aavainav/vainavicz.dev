import * as React from "react";

interface ICDropdownProps {
    readonly id: string;
    readonly placeholder: string;
}

interface ICDropdownState {
    value: string;
}

export default class CDropdown extends React.Component<ICDropdownProps, ICDropdownState> {
    render() {
        return (
            <div className="d-flex align-items-start w-100">
            </div>
        );
    }
}