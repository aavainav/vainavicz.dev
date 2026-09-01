import { createPopper, Instance, Options, Placement } from "@popperjs/core";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

import FFieldInput, { IFieldInputComponent } from "../field-input/field-input";
import { buildClasses } from "../../utils/class-names";
import { IOptionValue } from "./model";

export type { Placement };

/** Specifies how a selected value/description option is displayed: just the value, the value and description concatenated, or just the description. */
export type FSelectFormat = "valueOnly" | "valueAndDescription" | "descriptionOnly";

const eventListenerOptions = { passive: true, capture: true };

/** Resolves the display text for an option according to the given format. */
function formatOptionText(option: IOptionValue, format: FSelectFormat): string {
    if (format === "descriptionOnly") {
        return option.description;
    }

    return format === "valueOnly" ? option.value : `${option.value}-${option.description}`;
}

function isSelected(option: IOptionValue, value: IOptionValue | IOptionValue[] | undefined): boolean {
    if (!value) {
        return false;
    }

    return Array.isArray(value) ? value.some(selected => selected.value === option.value) : value.value === option.value;
}

interface IFFieldSelectProps {
    readonly disabled?: boolean;
    /** Controls how each option's text is displayed; the default is `"valueAndDescription"`. */
    readonly format?: FSelectFormat;
    readonly id?: string;
    readonly invalid?: boolean;
    readonly menuPlacement?: Placement;
    /** Whether more than one option can be selected at a time; when true, `value`/`onChange` deal in arrays. Default false. */
    readonly multiple?: boolean;
    readonly options: IOptionValue[] | (() => Promise<IOptionValue[]>);
    /** Text shown when nothing is selected; default "Select...". */
    readonly placeholder?: string;
    /** Shows a search box to filter options by value/description; recommended for long option lists. Default false. */
    readonly searchable?: boolean;
    readonly value?: IOptionValue | IOptionValue[];

    onChange?: (value: IOptionValue | IOptionValue[]) => void;
}

/** A field control for selecting one or more value/description options, bound directly to a field model's value via `value`/`onChange`. */
export default function FFieldSelect({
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

        const loadOptions = Array.isArray(options) ? Promise.resolve(options) : options();
        loadOptions.then(resolved => {
            if (isMounted) {
                setLoadedOptions(resolved);
                setIsLoading(false);
            }
        });

        return () => { isMounted = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options]);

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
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
            ? formatOptionText(selectedOptions[0], format)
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
        <div className="dropdown">
            <div ref={toggleRef} className={isOpen ? "show" : ""}>
                <button
                    id={id}
                    type="button"
                    className={buildClasses("form-select c-field-select__toggle", invalid ? "is-invalid" : "")}
                    disabled={disabled}
                    onClick={toggleMenu}
                >
                    <span className={selectedOptions.length === 0 ? "text-muted" : ""}>{title}</span>
                </button>
            </div>
            <div
                ref={menuRef}
                className={buildClasses("dropdown-menu dropdown-menu-stretch p-0", isOpen ? "show" : "")}
                style={{ margin: 0 }}
                tabIndex={-1}
                onClick={(event) => event.stopPropagation()}
            >
                {searchable && (
                    <div className="c-field-select__search px-1 pb-1">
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
                            className="dropdown-item d-flex align-items-center justify-content-between"
                            onClick={(event) => { event.preventDefault(); handleSelect(option); }}
                        >
                            <span>{formatOptionText(option, format)}</span>
                            {isSelected(option, value) && <i className="bi-check" />}
                        </a>
                    ))
                ) : (
                    <small className="text-muted fst-italic px-2">No results found</small>
                )}
            </div>
        </div>
    );
}
