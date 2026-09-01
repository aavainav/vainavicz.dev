import { createPopper, Instance, Options, Placement, State } from "@popperjs/core";
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

import FButton, { FButtonSize, FButtonStyle, FButtonType, FButtonVariant } from "../button/button";
import FFieldDropdownItem, { IDropdownItem } from "../field-dropdown-item/field-dropdown-item";
import { buildClasses } from "../../utils/class-names";

export type { Placement, State };

export type FDropdownArrowDisplay = "right" | "hidden";
export type FDropdownMenuWidth = "auto" | "stretch";
export type FDropdownMenuPadding = "default" | "none";

export interface IDropdownController {
    hideMenu(): void;
    showMenu(): void;
    toggleMenu(): void;
}

interface IFFieldDropdownProps {
    readonly arrowDisplay?: FDropdownArrowDisplay;
    /** Specifies custom CSS classes to add to the drop down button. */
    readonly buttonClass?: string;
    /** Specifies the type of button to use for the dropdown; the default is a link (anchor tag). */
    readonly buttonType?: FButtonType;
    readonly buttonStyle?: FButtonStyle;
    readonly buttonSize?: FButtonSize;
    readonly buttonVariant?: FButtonVariant;
    readonly buttonShadow?: boolean;
    readonly className?: string;
    readonly disabled?: boolean;
    readonly fallbackPlacements?: Placement[];
    readonly icon?: string;
    readonly items?: IDropdownItem[];
    /** The menu offset is based on the popper js options: https://popper.js.org/docs/v2/modifiers/offset/ */
    readonly menuOffset?: [number, number];
    readonly menuPadding?: FDropdownMenuPadding;
    readonly menuPlacement?: Placement;
    readonly menuWidth?: FDropdownMenuWidth;
    readonly title?: string;
    readonly renderToggle?: (controller: IDropdownController, isOpen: boolean) => React.ReactNode;
    readonly renderTitle?: (title: string | undefined) => React.ReactNode;
    readonly renderMenu?: (controller: IDropdownController) => React.ReactNode;
    onBeforeShow?: () => void;
    onHide?: () => void;
    onInitialized?: (controller: IDropdownController) => void;
    onMenu?: (state: State) => void;
    onMenuFirstUpdate?: () => void;
    onShow?: () => void;
}

const eventListenerOptions = { passive: true, capture: true };

export function DropdownDivider(): React.JSX.Element {
    return <div className="dropdown-divider" />;
}

const FFieldDropdown = forwardRef<IDropdownController, IFFieldDropdownProps>(function FFieldDropdown({
    arrowDisplay = "right",
    disabled = false,
    buttonClass = "",
    buttonSize = "normal",
    buttonStyle = "muted",
    buttonType = "button",
    buttonVariant = "primary",
    buttonShadow = true,
    className,
    fallbackPlacements = [],
    items = [],
    menuPlacement = "bottom-start",
    menuWidth = "auto",
    menuPadding = "default",
    menuOffset,
    icon,
    title,
    renderToggle,
    renderTitle,
    renderMenu,
    onBeforeShow,
    onHide,
    onInitialized,
    onMenu,
    onMenuFirstUpdate,
    onShow
}, ref) {
    const [isOpen, setIsOpen] = useState(false);
    const toggleRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const popperRef = useRef<Instance | undefined>(undefined);

    const destroyPopper = useCallback((): void => {
        if (popperRef.current) {
            popperRef.current.destroy();
            popperRef.current = undefined;
        }
    }, []);

    const hideMenu = useCallback((): void => {
        setIsOpen(current => {
            if (!current) {
                return current;
            }

            destroyPopper();
            onHide?.();
            return false;
        });
    }, [destroyPopper, onHide]);

    const showMenu = useCallback((): void => {
        setIsOpen(current => {
            if (current) {
                return current;
            }

            onBeforeShow?.();
            return true;
        });
    }, [onBeforeShow]);

    const toggleMenu = useCallback((): void => {
        if (isOpen) {
            hideMenu();
        }
        else {
            showMenu();
        }
    }, [isOpen, hideMenu, showMenu]);

    // create the popper instance once the menu is open and its elements exist
    useEffect(() => {
        if (!isOpen || !toggleRef.current || !menuRef.current) {
            return;
        }

        const options: Partial<Options> = {
            placement: menuPlacement,
            onFirstUpdate: () => onMenuFirstUpdate?.(),
            modifiers: [{
                name: "event",
                enabled: true,
                phase: "main",
                fn: ({ state }) => onMenu?.(state)
            }]
        };

        if (menuOffset) {
            options.modifiers!.push({ name: "offset", options: { offset: menuOffset } });
        }

        if (fallbackPlacements.length > 0) {
            options.modifiers!.push({ name: "flip", options: { fallbackPlacements } });
        }

        popperRef.current = createPopper(toggleRef.current, menuRef.current, options);
        popperRef.current.update();
        onShow?.();

        return destroyPopper;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    // close the menu on an outside click/focus
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const processEventTarget = (target: EventTarget): void => {
            if (menuRef.current && toggleRef.current && !menuRef.current.contains(target as Node) && !toggleRef.current.contains(target as Node)) {
                hideMenu();
            }
        };

        const onDocumentClick = (event: MouseEvent): void => {
            if (event.target) {
                processEventTarget(event.target);
            }
        };

        const onFocusIn = (event: FocusEvent): void => {
            if (event.target) {
                processEventTarget(event.target);
            }
        };

        document.addEventListener("click", onDocumentClick, eventListenerOptions);
        document.addEventListener("focusin", onFocusIn, eventListenerOptions);

        return () => {
            document.removeEventListener("click", onDocumentClick, eventListenerOptions);
            document.removeEventListener("focusin", onFocusIn, eventListenerOptions);
        };
    }, [isOpen, hideMenu]);

    const hideMenuRef = useRef(hideMenu);
    hideMenuRef.current = hideMenu;
    const showMenuRef = useRef(showMenu);
    showMenuRef.current = showMenu;
    const toggleMenuRef = useRef(toggleMenu);
    toggleMenuRef.current = toggleMenu;

    const controllerRef = useRef<IDropdownController | undefined>(undefined);
    if (!controllerRef.current) {
        controllerRef.current = {
            hideMenu: () => hideMenuRef.current(),
            showMenu: () => showMenuRef.current(),
            toggleMenu: () => toggleMenuRef.current()
        };
    }

    useImperativeHandle(ref, () => controllerRef.current!, []);

    useEffect(() => {
        onInitialized?.(controllerRef.current!);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const menuClass = buildClasses(
        "dropdown-menu",
        menuWidth === "stretch" ? "dropdown-menu-stretch" : "",
        menuPadding === "none" ? "p-0" : "",
        isOpen ? "show" : ""
    );

    return (
        <div className={buildClasses("dropdown", className)}>
            <div ref={toggleRef} className={isOpen ? "show" : ""}>
                {renderToggle ? renderToggle(controllerRef.current, isOpen) : (
                    <FButton className={buttonClass} buttonStyle={buttonStyle} type={buttonType} shadow={buttonShadow} size={buttonSize} variant={buttonVariant} disabled={disabled} onClick={toggleMenu}>
                        {icon && <div className={buildClasses("dropdown-icon", title ? "pe-1" : "")}><i className={icon} /></div>}
                        {renderTitle ? renderTitle(title) : title}
                        {arrowDisplay !== "hidden" && (
                            <div className={arrowDisplay === "right" ? "dropdown-arrow-right" : ""}>
                                <i className={isOpen ? "bi-chevron-up" : "bi-chevron-down"} />
                            </div>
                        )}
                    </FButton>
                )}
            </div>
            {/* the dropdown-menu class sets a margin and causes a warning from popperJS */}
            <div ref={menuRef} className={menuClass} style={{ margin: 0 }} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
                {renderMenu ? renderMenu(controllerRef.current) : items.map((item, index) => (
                    <FFieldDropdownItem key={index} item={item} controller={controllerRef.current!} />
                ))}
            </div>
        </div>
    );
});

export default FFieldDropdown;
