import React from "react";
import { Search } from "@support/search";
import { Workbench, WorkbenchModel } from "@support/workbench";
import './App.css'

export default class App extends React.Component {
    render() {
        return (
            <div>
                <Search />
                <Workbench model={WorkbenchModel.create({ name: "My Workbench" })} />
            </div>
        );
    }
}