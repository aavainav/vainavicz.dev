import React, { useEffect } from "react";
import { useObservableValue, useService } from "@common/react";

import { IListeningService } from "../services/listening";

/** The page's demo: a button that raises an event, over how often each way of listening has heard it. */
export const EventDemo = (): React.JSX.Element => {
    const listeningService = useService<IListeningService>(IListeningService);
    const listeners = useObservableValue(listeningService.listeners);

    useEffect(() => {
        // they start afresh with the page, and stop with it
        const listening = listeningService.listen();
        return () => listening.remove();
    }, [listeningService]);

    return (
        <div className="event-demo">
            <button id="event-emitter__raise" type="button" className="button" onClick={() => listeningService.raise()}>Raise the event</button>
            <table className="event-demo__listeners">
                <thead>
                    <tr>
                        <th scope="col" className="event-demo__heading">Listener</th>
                        <th scope="col" className="event-demo__heading">Hears it</th>
                        <th scope="col" className="event-demo__heading event-demo__heading--times">Heard</th>
                    </tr>
                </thead>
                <tbody>
                    {listeners.map(({ hears, name, times }) => (
                        <tr key={name} id={`event-emitter__${name}`}>
                            <th scope="row" className="event-demo__name">{name}</th>
                            <td className="event-demo__hears">{hears}</td>
                            <td className="event-demo__times">{times}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
