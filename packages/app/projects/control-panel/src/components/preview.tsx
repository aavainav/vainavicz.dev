import React, { useState } from "react";
import { IControlPanelService } from "@app/control-panel";
import { useService } from "@common/react";

import { Switch } from "./switch";

/** Defines a module that is always on, and why. */
interface IAlwaysOn {
    /** The module's name, as shrub knows it. */
    readonly name: string;
    /** Why it can't be switched off, for a visitor. */
    readonly reason: string;
}

/** The modules no switch reaches: the workbench, which has no bootstrapper, and the workspace and this panel, whose bootstrappers never ask. */
const alwaysOn: ReadonlyArray<IAlwaysOn> = [
    { name: "workbench", reason: "The shell. Every module plugs into it." },
    { name: "workspace", reason: "Every project needs it." },
    { name: "project-control-panel", reason: "This panel. Off, you'd have no way back." }
];

/** What the bar says: the switches as this page loaded them, or how many differ from that. */
function toStatus(changes: number): string {
    if (changes === 0) {
        return "As loaded";
    }

    return `${changes} ${changes === 1 ? "change" : "changes"}`;
}

/** What the control panel draws beside its file: a switch for each module the bootstrappers ask about, set as this page loaded them; the modules always on; and a bar that publishes the switches and reloads, as a real site's control panel would publish them without a deploy. */
export default function Preview(): React.JSX.Element {
    const controlPanel = useService<IControlPanelService>(IControlPanelService);
    // the modules this page loaded switched off, and those the visitor has switched off since, each in main.tsx's order
    const loaded = controlPanel.names.filter(name => controlPanel.off.includes(name));
    const [off, setOff] = useState<ReadonlyArray<string>>(loaded);
    const changes = controlPanel.names.filter(name => loaded.includes(name) !== off.includes(name)).length;

    const toggle = (name: string): void => setOff(controlPanel.names.filter(each => each === name ? !off.includes(each) : off.includes(each)));
    const publish = (): void => {
        controlPanel.publish(off);
        controlPanel.reload();
    };

    return (
        <div id="control-panel-preview" className="workspace__sandbox">
            <div className="workspace__bar">
                <span id="control-panel-preview__status">{toStatus(changes)}</span>
                <span className="control-panel__actions">
                    <button id="control-panel-preview__reset" type="button" className="workspace__reset" disabled={off.length === 0} onClick={() => setOff([])}>Reset</button>
                    <button id="control-panel-preview__publish" type="button" className="workspace__reset control-panel__publish" disabled={changes === 0} onClick={publish}>Publish</button>
                </span>
            </div>
            <div className="control-panel">
                <p className="control-panel__lede">Switch a project off and publish: the page reloads, and the workbench's bootstrapper, on the left, leaves it out before anything loads. A real site keeps its switches on its server, so every visitor gets the change without a deploy; this one keeps them in your browser, so only you do.</p>
                <h2 className="control-panel__heading">Switches</h2>
                <ul className="control-panel__list">
                    {controlPanel.names.map(name => (
                        <li key={name} className="control-panel__row">
                            <span className="control-panel__name">{name}</span>
                            <span className="control-panel__state">{controlPanel.off.includes(name) ? "Not loaded" : "Loaded"}</span>
                            <Switch isOn={!off.includes(name)} name={name} onToggle={() => toggle(name)} />
                        </li>
                    ))}
                </ul>
                <h2 className="control-panel__heading">Always on</h2>
                <ul className="control-panel__list">
                    {alwaysOn.map(module => (
                        <li key={module.name} className="control-panel__row">
                            <span className="control-panel__name">{module.name}</span>
                            <span className="control-panel__state">{module.reason}</span>
                            <Switch isOn={true} name={module.name} />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
