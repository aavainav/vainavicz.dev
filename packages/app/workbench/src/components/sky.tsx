import React, { useEffect, useRef } from "react";
import { useService } from "@common/react";

import { ISkyService, IThemeService } from "../services";

/** Deep space's sky behind the shell: a canvas across the window, drawn again as the window resizes or the theme changes. */
export default function Sky(): React.JSX.Element {
    const canvas = useRef<HTMLCanvasElement>(null);
    const skyService = useService<ISkyService>(ISkyService);
    const themeService = useService<IThemeService>(IThemeService);

    useEffect(() => {
        const draw = () => canvas.current && skyService.draw(canvas.current);
        // a resize draws once a frame at most, however many events the browser sends
        let frame = 0;
        const resized = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(draw);
        };

        draw();
        const listener = themeService.onChanged(draw);
        window.addEventListener("resize", resized);
        return () => {
            cancelAnimationFrame(frame);
            listener.remove();
            window.removeEventListener("resize", resized);
        };
    }, [skyService, themeService]);

    return <canvas id="workbench-sky" ref={canvas} className="workbench__sky" aria-hidden="true" />;
}
