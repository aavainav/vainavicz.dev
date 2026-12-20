import { EventEmitter, IEvent } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";

export const IThemeService = createService<IThemeService>("workbench-theme-service");

/** The themes the site draws in: light is the instrument look, dark is deep space. */
export type Theme = "dark" | "light";

/** Defines the service holding the site's theme. */
export interface IThemeService {
    /** Raised with the theme each time it changes. */
    readonly onChanged: IEvent<Theme>;
    /** The theme the site is drawn in. */
    readonly theme: Theme;

    /** Draws the site in the theme given, and remembers it for the visitor's next visit. */
    setTheme: (theme: Theme) => void;
    /** Switches to the other theme. */
    toggleTheme: () => void;
}

/** Holds the theme: the one the visitor last chose, else the system's. Draws the page in it by setting `data-theme` on `<html>`, which the tokens read. */
@Singleton
export class ThemeService implements IThemeService {
    private readonly changed = new EventEmitter<Theme>("theme-changed");
    private current: Theme;
    private readonly storageKey = "theme";

    constructor() {
        this.current = this.readChoice() ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        this.draw();
    }

    get onChanged(): IEvent<Theme> { return this.changed.event; }
    get theme(): Theme { return this.current; }

    setTheme(theme: Theme): void {
        if (theme === this.current) {
            return;
        }

        this.current = theme;
        this.draw();
        this.storeChoice(theme);
        void this.changed.emit(theme);
    }

    toggleTheme(): void {
        this.setTheme(this.current === "dark" ? "light" : "dark");
    }

    private draw(): void {
        document.documentElement.dataset.theme = this.current;
    }

    private readChoice(): Theme | undefined {
        try {
            const choice = localStorage.getItem(this.storageKey);
            return choice === "dark" || choice === "light" ? choice : undefined;
        } catch {
            // storage can be switched off; the system's theme stands in
            return undefined;
        }
    }

    private storeChoice(theme: Theme): void {
        try {
            localStorage.setItem(this.storageKey, theme);
        } catch {
            // without storage the choice lasts until the page closes
        }
    }
}
