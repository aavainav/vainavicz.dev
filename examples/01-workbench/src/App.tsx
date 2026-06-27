import React from "react";
import { Workbench, WorkbenchModel } from "@support/workbench";
import './App.css'

export default class App extends React.Component {
    render() {
        return (<Workbench model={WorkbenchModel.create({
          name: "My Workbench",
        })} />)
    }
}