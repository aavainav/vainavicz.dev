import React from "react";
import { Settings } from "../settings";

export default function Toolbar(): React.JSX.Element {
    return (
        <nav className="navbar navbar-expand-lg">
            <div className="d-flex ms-auto">
                <Settings />
            </div>
        </nav>
    );
}