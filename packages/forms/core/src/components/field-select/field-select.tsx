import { createPopper, Instance, Options, Placement } from "@popperjs/core";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { FButton } from "../button";
import { IValueListController } from "../../controllers/value-list-controller";
import FFieldInput, { IFieldInputComponent } from "../field-input/field-input";
import { IOptionValue } from "./model";

import { buildClasses } from "../../utils/class-names";

export type { Placement };

/** Specifies how a selected value/description option is displayed: just the value, the value and description concatenated, or just the description. */
export type FSelectFormat = "valueOnly" | "valueAndDescription" | "descriptionOnly";

const eventListenerOptions = { passive: true, capture: true };

/** Resolves the display text for the current selection according to the given format. */
function formatSelectedText(option: IOptionValue, format: FSelectFormat): string {
    if (format === "descriptionOnly") {
        return option.description;
    }

    return format === "valueOnly" ? option.value : getOptionText(option);
}

/** Resolves the text for an option in the dropdown menu, which always shows both the value and description. */
function getOptionText(option: IOptionValue): string {
    return `${option.value} - ${option.description}`;
}

function isSelected(option: IOptionValue, value: IOptionValue | IOptionValue[] | undefined): boolean {
    if (!value) {
        return false;
    }

    return Array.isArray(value) ? value.some(selected => selected.value === option.value) : value.value === option.value;
}

interface IFFieldSelectProps {
    /** Identifies this value list in the `controller`'s cache; caching is only applied when a `controller` is also given. */
    readonly cacheKey?: string;
    /** An optional value list controller used to cache the resolved options, so selects sharing a `cacheKey` only load them once. */
    readonly controller?: IValueListController;
    /** Disables the toggle button, preventing the menu from being opened. Default false. */
    readonly disabled?: boolean;
    /** Controls how the selected option's text is displayed; the dropdown menu always shows the value and description. The default is `"valueAndDescription"`. */
    readonly format?: FSelectFormat;
    /** The `id` attribute applied to the toggle button. */
    readonly id?: string;
    /** Applies invalid styling to the toggle button. Default false. */
    readonly invalid?: boolean;
    /** Popper.js placement of the dropdown menu relative to the toggle button; default `"bottom-start"`. */
    readonly menuPlacement?: Placement;
    /** Whether more than one option can be selected at a time; when true, `value`/`onChange` deal in arrays. Default false. */
    readonly multiple?: boolean;
    /** The selectable options, or a function that asynchronously loads them when the menu is opened. */
    readonly options: IOptionValue[] | (() => Promise<IOptionValue[]>);
    /** Text shown when nothing is selected; default "Select...". */
    readonly placeholder?: string;
    /** Shows a search box to filter options by value/description; recommended for long option lists. Default false. */
    readonly searchable?: boolean;
    /** The currently selected option, or options when `multiple` is true. */
    readonly value?: IOptionValue | IOptionValue[];

    /** Called with the updated selection whenever the user selects or deselects an option. */
    onChange?: (value: IOptionValue | IOptionValue[]) => void;
}

/** A field control for selecting one or more value/description options, bound directly to a field model's value via `value`/`onChange`. */
export default function FFieldSelect({
    cacheKey,
    controller,
    disabled = false,
    format = "valueAndDescription",
    id,
    invalid = false,
    menuPlacement = "bottom-start",
    multiple = false,
    options,
    placeholder = "Select...",
    searchable = false,
    value,
    onChange
}: IFFieldSelectProps): React.JSX.Element {
    if (Array.isArray(value) && !multiple) {
        throw new Error("multiple must be true if value is an array.");
    }

    const [isOpen, setIsOpen] = useState(false);
    const [loadedOptions, setLoadedOptions] = useState<IOptionValue[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const toggleRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const popperRef = useRef<Instance | undefined>(undefined);
    const searchInputRef = useRef<IFieldInputComponent>(null);

    useEffect(() => {
        let isMounted = true;
        setIsLoading(true);

        const loadOptions = Array.isArray(options)
            ? Promise.resolve(options)
            : cacheKey && controller
                ? controller.getOptions(cacheKey, options)
                : options();

        loadOptions.then(resolved => {
            if (isMounted) {
                setLoadedOptions(resolved);
                setIsLoading(false);
            }
        });

        return () => { isMounted = false; };
    }, [options, cacheKey, controller]);

    const destroyPopper = useCallback((): void => {
        if (popperRef.current) {
            popperRef.current.destroy();
            popperRef.current = undefined;
        }
    }, []);

    const closeMenu = useCallback((): void => {
        setIsOpen(current => {
            if (!current) {
                return current;
            }

            destroyPopper();
            setSearchTerm("");
            return false;
        });
    }, [destroyPopper]);

    const toggleMenu = useCallback((): void => setIsOpen(current => !current), []);

    // create the popper instance once the menu is open and its elements exist
    useEffect(() => {
        if (!isOpen || !toggleRef.current || !menuRef.current) {
            return;
        }

        const popperOptions: Partial<Options> = { placement: menuPlacement };
        popperRef.current = createPopper(toggleRef.current, menuRef.current, popperOptions);
        popperRef.current.update();

        if (searchable) {
            requestAnimationFrame(() => searchInputRef.current?.focus());
        }

        return destroyPopper;
    }, [isOpen]);

    // close the menu on an outside click/focus
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const processEventTarget = (target: EventTarget): void => {
            if (menuRef.current && toggleRef.current && !menuRef.current.contains(target as Node) && !toggleRef.current.contains(target as Node)) {
                closeMenu();
            }
        };

        const onDocumentClick = (event: MouseEvent): void => { if (event.target) { processEventTarget(event.target); } };
        const onFocusIn = (event: FocusEvent): void => { if (event.target) { processEventTarget(event.target); } };

        document.addEventListener("click", onDocumentClick, eventListenerOptions);
        document.addEventListener("focusin", onFocusIn, eventListenerOptions);

        return () => {
            document.removeEventListener("click", onDocumentClick, eventListenerOptions);
            document.removeEventListener("focusin", onFocusIn, eventListenerOptions);
        };
    }, [isOpen, closeMenu]);

    const filteredOptions = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!searchable || !query) {
            return loadedOptions;
        }

        return loadedOptions.filter(option =>
            option.value.toLowerCase().includes(query) || option.description.toLowerCase().includes(query));
    }, [loadedOptions, searchable, searchTerm]);

    const selectedOptions = useMemo(() => loadedOptions.filter(option => isSelected(option, value)), [loadedOptions, value]);

    const title = selectedOptions.length === 0
        ? placeholder
        : selectedOptions.length === 1
            ? formatSelectedText(selectedOptions[0], format)
            : `${selectedOptions.length} selected`;

    const handleSelect = (option: IOptionValue): void => {
        if (multiple) {
            const current = Array.isArray(value) ? value : [];
            const updated = isSelected(option, value) ? current.filter(selected => selected.value !== option.value) : [...current, option];
            onChange?.(updated);
        } else {
            onChange?.(option);
            closeMenu();
        }
    };

    return (
        <div className="f-field-select">
            <div ref={toggleRef} className={isOpen ? "show" : ""}>
                <FButton
                    id={id}
                    type="button"
                    className={buildClasses("f-field-select__toggle form-select", invalid ? "is-invalid" : "", "rounded-0")}
                    disabled={disabled}
                    variant="none"
                    onClick={toggleMenu}
                >
                    <span className={buildClasses("fw-bold", selectedOptions.length === 0 ? "text-muted" : "")}>{title}</span>
                </FButton>
            </div>
            <div
                ref={menuRef}
                className={buildClasses("f-field-select__dropdown-menu dropdown-menu dropdown-menu-stretch p-0", isOpen ? "show" : "")}
                style={{ margin: 0 }}
                tabIndex={-1}
                onClick={(event) => event.stopPropagation()}
            >
                {searchable && (
                    <div className="f-field-select__search px-1 pb-1">
                        <FFieldInput
                            ref={searchInputRef}
                            id={id ? `${id}-search` : undefined}
                            autocomplete="off"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={setSearchTerm}
                        />
                    </div>
                )}
                {isLoading ? (
                    <small className="text-muted fst-italic px-2">Loading...</small>
                ) : filteredOptions.length > 0 ? (
                    filteredOptions.map(option => (
                        <a
                            key={option.value}
                            href="#"
                            className="f-field-select__dropdown-item dropdown-item d-flex align-items-center justify-content-between"
                            onClick={(event) => { event.preventDefault(); handleSelect(option); }}
                        >
                            <span>{getOptionText(option)}</span>
                            {isSelected(option, value) && <i className="bi-check-circle-fill" />}
                        </a>
                    ))
                ) : (
                    <small className="text-muted fst-italic px-2">No results found</small>
                )}
            </div>
        </div>
    );
}
