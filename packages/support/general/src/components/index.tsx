import React from "react";
import CPage from "@core/ui/dist/components/page";

interface IGeneralProps {
    
}

interface IGeneralState {
}

export default class General extends React.Component<IGeneralProps, IGeneralState> {
    render() {
        return (
            <div>
                <h1>General</h1>
                <CPage />
            </div>
        );
    }
}