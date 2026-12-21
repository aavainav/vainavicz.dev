import React, { useEffect, useRef, useState } from "react";
import * as zod from "zod";
import { IThemeService, Theme } from "@app/workbench";
import { useService } from "@common/react";

/** What atom.forms' preview page sends once it listens for the site's theme: `{ type: "ready" }`. */
const readyMessageSchema = zod.object({
    type: zod.literal("ready")
});

/** What atom.forms draws beside its file: its preview page, built in atom.forms and copied here by `yarn previews`, framed and kept in the site's theme. */
export default function Preview(): React.JSX.Element {
    const themeService = useService<IThemeService>(IThemeService);
    const frame = useRef<HTMLIFrameElement>(null);
    // the theme the page opens in; a change after that is sent to it, since a new address would load it again
    const [opened] = useState<Theme>(() => themeService.theme);

    useEffect(() => {
        const send = (theme: Theme): void => frame.current?.contentWindow?.postMessage({ theme, type: "theme" }, window.location.origin);

        // the page says when it listens, since a theme sent while it loads goes unheard
        const onMessage = (event: MessageEvent): void => {
            if (event.source === frame.current?.contentWindow && readyMessageSchema.safeParse(event.data).success) {
                send(themeService.theme);
            }
        };

        const listener = themeService.onChanged(send);
        window.addEventListener("message", onMessage);
        return () => {
            listener.remove();
            window.removeEventListener("message", onMessage);
        };
    }, [themeService]);

    return <iframe id="atom-forms-preview" ref={frame} className="workspace__frame" src={`/previews/atom-forms/index.html?theme=${opened}`} title="atom.forms preview" />;
}
