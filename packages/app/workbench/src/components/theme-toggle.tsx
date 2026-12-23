import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IThemeService, Theme } from "../services";

/** The class of one of the toggle's options; the one on is filled. */
function toOptionClass(on: boolean): string {
    return on ? "theme-toggle__option theme-toggle__option--on" : "theme-toggle__option";
}

/** The header's switch between the light and dark themes, showing which one is on. */
export default function ThemeToggle(): React.JSX.Element {
    const themeService = useService<IThemeService>(IThemeService);
    const [theme, setTheme] = useState<Theme>(themeService.theme);

    useEffect(() => {
        const listener = themeService.onChanged(setTheme);
        // the theme can change between the first draw and now: catch up with it
        setTheme(themeService.theme);
        return () => listener.remove();
    }, [themeService]);

    const other: Theme = theme === "dark" ? "light" : "dark";

    return (
        <button id="workbench-header__theme" className="theme-toggle" type="button" aria-label={`Switch to the ${other} theme`} onClick={() => themeService.toggleTheme()}>
            <span className={toOptionClass(theme === "light")}>Light</span>
            <span className={toOptionClass(theme === "dark")}>Dark</span>
        </button>
    );
}
