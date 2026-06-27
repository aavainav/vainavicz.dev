import React from "react";
import { IWorkbenchModel } from "../models";

interface IWorkbenchProps {
    model: IWorkbenchModel;
}

interface IWorkbenchState {
}

export default class Workbench extends React.Component<IWorkbenchProps, IWorkbenchState> {
    render() {
        return (
            <div>
                <h1>Workbench</h1>
                <p>{this.props.model.name}</p>
            </div>
        );
    }
}