import React, { useEffect, useRef, useState } from "react";
import { PreviewFrame } from "@areas/workspace";
import { useService } from "@common/react";

import { channel, IMessage } from "../compose-message";
import { IBotActivity, IRecordsBotService, ITally } from "../services/records-bot";
import { source } from "../source";

/** What a real bot would send the channel's webhook for a message, in the shape Slack's incoming webhooks take. */
function toPayload(message: IMessage): string {
    return JSON.stringify({ text: message.text });
}

/** What the bar says the bot has heard, and what it did with it. */
function toTally(tally: ITally): string {
    return `Heard ${tally.heard} · posted ${tally.posted} · repeated ${tally.repeated} · passed over ${tally.passedOver}`;
}

/** When a message was posted, by the visitor's clock. */
function toTime(at: number): string {
    return new Date(at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/** What the records bot draws beside its file: the channel it posts to, over atom.forms' preview page as built, whose records it hears. */
export default function Preview(): React.JSX.Element {
    const bot = useService<IRecordsBotService>(IRecordsBotService);
    const [activity, setActivity] = useState<IBotActivity>(bot.activity);
    const list = useRef<HTMLOListElement>(null);
    const last = activity.messages.at(-1);

    useEffect(() => {
        // what the bot heard between the first draw and listening
        setActivity(bot.activity);
        const listener = bot.onChanged(setActivity);
        return () => listener.remove();
    }, [bot]);

    // the newest message in view, as a chat keeps it
    useEffect(() => {
        if (list.current) {
            list.current.scrollTop = list.current.scrollHeight;
        }
    }, [activity.messages.length]);

    return (
        <div id="records-bot-preview" className="workspace__sandbox">
            <section className="records-bot" aria-label={channel}>
                <div className="workspace__bar records-bot__bar">
                    <span>{channel}</span>
                    <span id="records-bot-preview__tally">{toTally(activity.tally)}</span>
                </div>
                <p className="records-bot__lede">The bot hears every audit record atom.forms' page below sends the site, and posts each workflow transition here: the report and who acted, never what was written in it. Issue a citation or submit a crash report. A real bot posts the same line to Slack or Teams from a server, where the channel's webhook address is kept.</p>
                {/* a log, so a screen reader hears each message as it is posted */}
                <ol ref={list} id="records-bot-preview__messages" className="records-bot__messages" role="log">
                    {activity.messages.map(message => (
                        <li key={message.recordId} className="records-bot__message">
                            <span className="records-bot__author">records-bot</span>
                            <time className="records-bot__time" dateTime={new Date(message.at).toISOString()}>{toTime(message.at)}</time>
                            <p className="records-bot__text">{message.text}</p>
                        </li>
                    ))}
                </ol>
                {last ? (
                    <p id="records-bot-preview__payload" className="records-bot__payload">
                        <span className="records-bot__label">Sent as</span>
                        <code>{toPayload(last)}</code>
                    </p>
                ) : (
                    <p id="records-bot-preview__hint" className="workspace__hint">Nothing posted yet.</p>
                )}
            </section>
            {/* the page as built, always: the file on the left is the bot's, which the page doesn't run */}
            <PreviewFrame address="/previews/atom-forms/index.html" source={source} title="atom.forms preview" written={source} />
        </div>
    );
}
