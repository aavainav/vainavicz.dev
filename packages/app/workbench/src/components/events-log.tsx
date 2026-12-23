import React from "react";

import { IEventEntry } from "../services";

/** Defines the log's props. */
export interface IEventsLogProps {
    /** The events logged, oldest first, as the event service keeps them. */
    readonly entries: ReadonlyArray<IEventEntry>;
}

/** When an event was raised, by the visitor's clock, to the second: `14:02:11`. */
function toClock(at: number): string {
    const date = new Date(at);
    return [date.getHours(), date.getMinutes(), date.getSeconds()].map(part => String(part).padStart(2, "0")).join(":");
}

/** The panel's Events tab: each event logged, newest first, with when it was raised, the service that raised it, its name, and what it carried in words; or, before any, a line saying so. */
export default function EventsLog({ entries }: IEventsLogProps): React.JSX.Element {
    if (entries.length === 0) {
        return <p id="workbench-panel__no-events" className="panel__hint">Nothing logged yet: each event a module registers shows here as its service raises it.</p>;
    }

    return (
        <table className="panel__table">
            <thead>
                <tr>
                    <th className="panel__heading" scope="col">Time</th>
                    <th className="panel__heading" scope="col">Service</th>
                    <th className="panel__heading" scope="col">Event</th>
                    <th className="panel__heading" scope="col">Detail</th>
                </tr>
            </thead>
            <tbody>
                {[...entries].reverse().map(entry => (
                    <tr key={entry.id} className="panel__row">
                        <td className="panel__cell panel__cell--muted"><time dateTime={new Date(entry.at).toISOString()}>{toClock(entry.at)}</time></td>
                        <td className="panel__cell">{entry.service}</td>
                        <td className="panel__cell panel__cell--event">{entry.name}</td>
                        <td className="panel__cell">{entry.detail}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
