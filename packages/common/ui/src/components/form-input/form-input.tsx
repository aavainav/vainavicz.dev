import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { buildClasses } from "../../utils/class-names";
import { Filter, IFilterable, IFilterRef } from "../../utils/filterable";

import { CIcon } from "../icon";
import { CTooltip } from "../tooltip";

export type CFormInputBorderVisibility = "visible" | "hidden" | "interactive";
export type CFormInputType = "text" | "number" | "email" | "password" | "tel" | "date";
export type CFormInputIconColor = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "light" | "dark";

const defaultMinChars = 3;

/** An async callback that gets invoked whenever the input changes. */
export interface IAsyncCallback<TResult = any> {
    /** The minimum number of characters before the input callback is invoked. */
    readonly minChars?: number;
    /** An optional callback that will be invoked on a successful callback operation. */
    readonly result?: (value: TResult) => void;
    /**
     * A callback that will be invoked when the input has changed. Return a truthy value if successful or a falsy value if not.
     * Users should either listen for the 'onResult' behavior via the result callback above to handle the result of the operation.
     * @param {string} input - The raw input from the element.
     * @param {*} value - The converted value that is bound to the input's value prop.
     */
    input(input: string, value: any): Promise<TResult>;
}

/** Represents a filterable target whose filter will be applied whenever the input has changed. */
export interface IFormInputFilterTarget<TData> {
    /** The minimum number of characters before the filter is applied to the target. */
    readonly minChars?: number;
    /** Allows preparing the input value before the filter is applied; the value returned is the input that will be passed to the current filter. */
    readonly prepare?: (input: string) => string;
    /** The target object to apply a filter against. */
    readonly target: IFilterable<TData>;
    /**
     * A filter to apply whenever the input has changed.
     * @param {string} input - The raw input from the element.
     * @param {*} value - The converted value that is bound to the input's value prop.
     */
    readonly filter: (input: string, value: any, data: TData) => boolean;
}

/** Options for the format callback. */
export interface IFormatOptions {
    readonly partial: boolean;
}

/** A callback to handle formatting an input value, e.g. to apply a mask. */
export interface IInputFormatter {
    (value: string, options: IFormatOptions): string | undefined;
}

/** Handles converting between the raw input text and the bound value. */
export interface IValueConverter {
    readonly toPropertyValue?: (value: string) => any;
    readonly fromPropertyValue?: (value: any) => string;
}

/** Exposes imperative operations on the form input. */
export interface IFormInputComponent {
    focus(): void;
}

interface IFormatState {
    oldInput: string;
    oldSelectionStart: number | null;
    oldSelectionEnd: number | null;
}

function isSymbol(char: string, symbols: Array<string>): boolean {
    return symbols.indexOf(char) > -1;
}

function isAlphanumericKey(key: string): boolean {
    const value = key.length === 1 ? key.charCodeAt(0) : 0;
    return (value >= 65 && value <= 90) || (value >= 97 && value <= 122);
}

function isNumericKey(key: string): boolean {
    const value = key.length === 1 ? key.charCodeAt(0) : 0;
    return value >= 48 && value <= 57;
}

function isValidKey(key: string, alphanumeric: boolean, allowNumbers: boolean, symbols: Array<string>): boolean {
    // first check if any key/character is allowed
    if (allowNumbers && alphanumeric && !symbols.length) {
        return true;
    }

    return isSymbol(key, symbols)
        || (allowNumbers && isNumericKey(key))
        || (alphanumeric && isAlphanumericKey(key));
}

// Backspace normally deletes one character; this skips it over any adjacent symbol characters so masks/formatting aren't deleted one symbol at a time.
function handleBackspace(target: HTMLInputElement, symbols: Array<string>): void {
    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;

    if (!start) {
        return;
    }

    const calculateStart = (start: number, end: number): number => {
        const hasSelection = start !== end;

        while (start > 0 && isSymbol(target.value[start - 1], symbols)) {
            start--;
        }

        if (start && !hasSelection) {
            // if there was no selection delete the next character and re-evaluate
            return calculateStart(start - 1, end);
        }

        return start;
    };

    target.selectionStart = calculateStart(start, end);
}

// Extends the delete selection over any adjacent symbol characters for the same reason as handleBackspace above.
function handleDelete(target: HTMLInputElement, symbols: Array<string>): void {
    const start = target.selectionStart || 0;
    let end = target.selectionEnd || 0;

    if (end >= target.value.length) {
        return;
    }

    // select the character that would be deleted if there currently isn't a selection
    end = start === end ? end + 1 : end;

    while (end < target.value.length && isSymbol(target.value[end], symbols)) {
        end++;
    }

    target.selectionEnd = end;
}

function advanceCaret(target: HTMLInputElement, symbols: Array<string>): void {
    if (target.selectionStart !== target.selectionEnd) {
        return;
    }

    let index = target.selectionStart || 0;
    while (index < target.value.length - 1 && isSymbol(target.value[index + 1], symbols)) {
        index++;
    }

    // move the caret forward past any symbols in the string
    target.setSelectionRange(index, index);
}

function formatValue(value: string, partial: boolean, formatter: IInputFormatter | undefined): string {
    // if the formatter fails to format the value return the original value
    return formatter ? formatter(value, { partial }) || value : value;
}

function getDisplayValue(value: any, converter: IValueConverter | undefined, formatter: IInputFormatter | undefined): string {
    let input = "";

    if (value !== undefined && value !== null) {
        if (converter?.fromPropertyValue) {
            input = converter.fromPropertyValue(value);
        }
        else if (typeof value.toString === "function") {
            input = value.toString();
        }
        else {
            throw new Error(`Invalid value type (${typeof value}), a value converter is expected.`);
        }
    }

    return formatValue(input, /* partial */ true, formatter);
}

interface ICFormInputProps {
    /** The unique identifier for the input element. */
    readonly id: string;
    /** Restricts input to alphanumeric characters; default to true. Combine with `number`/`symbols` to further restrict input. */
    readonly alphanumeric?: boolean;
    /** The async callback to invoke when the input changes. */
    readonly asyncCallback?: IAsyncCallback<any>;
    /** The autocomplete attribute for the input element. */
    readonly autocomplete?: React.HTMLInputAutoCompleteAttribute;
    /** Automatically focuses the input when it mounts. */
    readonly autofocus?: boolean;
    /** The visibility of the input's border. */
    readonly borderVisibility?: CFormInputBorderVisibility;
    /** Clears the input's value when it loses focus. */
    readonly clearOnBlur?: boolean;
    /** Converts between the raw input text and the bound value. */
    readonly converter?: IValueConverter;
    /** Whether the input is disabled. */
    readonly disabled?: boolean;
    /** Shows a clear ('x') icon in place of `icon` whenever the input has a value; clicking it clears the input. Requires `icon` to also be set. */
    readonly enableClear?: boolean;
    /** The filter target for the input element. */
    readonly filterTarget?: IFormInputFilterTarget<any>;
    /** Formats the raw input text, e.g. to apply a mask. */
    readonly formatter?: IInputFormatter;
    /** An icon to display at the end of the input. */
    readonly icon?: string;
    /** The color of the icon. */
    readonly iconColor?: CFormInputIconColor;
    /** Tooltip text to display over the icon. */
    readonly iconTooltip?: string;
    /** An indicator that the input is invalid; default to false. */
    readonly invalid?: boolean;
    /** The maximum value for the input element. */
    readonly max?: number | string;
    /** The maximum length of the input's value. */
    readonly maxLength?: number | string;
    /** Restricts input to numeric characters; default to true. Combine with `alphanumeric`/`symbols` to further restrict input. */
    readonly number?: boolean;
    /** The placeholder text for the input element. */
    readonly placeholder?: string;
    /** Whether the placeholder text should be displayed in italics. */
    readonly placeholderItalics?: boolean;
    /** Characters that are always accepted as input regardless of `alphanumeric`/`number`, and are skipped over by backspace/delete. */
    readonly symbols?: Array<string>;
    /** The type of the input element. */
    readonly type?: CFormInputType;
    /** An indicator that the input is valid. */
    readonly valid?: boolean;
    /** The value of the input element. */
    readonly value?: any;
    /** The lost focus event handler for the form input. */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Invoked whenever the input is cleared, either via the clear icon, the escape key (when `enableClear`), or the value becoming empty. */
    onClear?: () => void;
    /** Change handler for the form input; called with the converted property value (or the raw text when no `converter` is provided). */
    onChange?: (value: any) => void;
    /** Focus handler for the form input. */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
}

function CFormInput({
    id,
    alphanumeric = true,
    asyncCallback,
    autocomplete = "on",
    autofocus = false,
    borderVisibility = "visible",
    clearOnBlur = false,
    converter,
    disabled,
    enableClear = false,
    filterTarget,
    formatter,
    icon,
    iconColor,
    iconTooltip,
    invalid = false,
    max,
    maxLength,
    number = true,
    placeholder,
    placeholderItalics,
    symbols = [],
    type,
    valid = false,
    value,
    onBlur,
    onChange,
    onClear,
    onFocus
}: ICFormInputProps, ref: React.ForwardedRef<IFormInputComponent>): React.JSX.Element {
    const [displayValue, setDisplayValue] = useState<string>(() => getDisplayValue(value, converter, formatter));

    const inputRef = useRef<HTMLInputElement | null>(null);
    const formatStateRef = useRef<IFormatState>({ oldInput: "", oldSelectionStart: null, oldSelectionEnd: null });
    const cancelAsyncRef = useRef<() => void>(() => {});
    const filterRef = useRef<IFilterRef<any> | undefined>(undefined);

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current?.focus()
    }));

    // keep the displayed value in sync whenever the bound value changes externally
    useEffect(() => {
        setDisplayValue(getDisplayValue(value, converter, formatter));
    }, [value]);

    // remove any filter applied to the filter target when unmounting or when the target itself changes
    useEffect(() => {
        return () => {
            filterRef.current?.remove();
            filterRef.current = undefined;
        };
    }, [filterTarget]);

    const applyFilter = useCallback((input: string, propertyValue: any) => {
        if (!filterTarget) {
            return;
        }

        if (!input || (filterTarget.minChars && input.length < filterTarget.minChars)) {
            filterRef.current?.remove();
            filterRef.current = undefined;
            return;
        }

        const preparedInput = filterTarget.prepare ? (filterTarget.prepare(input) || input) : input;

        setTimeout(() => {
            if (!preparedInput) {
                filterRef.current?.remove();
                filterRef.current = undefined;
                return;
            }

            const predicate: Filter<any> = (data) => filterTarget.filter(preparedInput, propertyValue, data);

            if (filterRef.current) {
                filterRef.current.replace(predicate);
            }
            else {
                filterRef.current = filterTarget.target.applyFilter(predicate);
            }
        }, 0);
    }, [filterTarget]);

    const clear = useCallback((): void => {
        setDisplayValue("");
        onChange?.(converter?.toPropertyValue ? converter.toPropertyValue("") : "");
        onClear?.();
    }, [converter, onChange, onClear]);

    const commitInput = useCallback((input: string): void => {
        setDisplayValue(input);

        // convert the input value to the expected property value -- this is useful when converting to a different type or when formatting needs to be removed
        const propertyValue = converter?.toPropertyValue ? converter.toPropertyValue(input) : input;

        onChange?.(propertyValue);

        cancelAsyncRef.current();
        applyFilter(input, propertyValue);

        if (!input) {
            onClear?.();
            return;
        }

        if (!asyncCallback || input.length < (asyncCallback.minChars ?? defaultMinChars)) {
            return;
        }

        const cancelPromise = new Promise<void>((resolve) => { cancelAsyncRef.current = resolve; });

        Promise.race([cancelPromise, asyncCallback.input(input, propertyValue)]).then((result) => {
            if (result) {
                asyncCallback.result?.(result);
            }
        });
    }, [applyFilter, asyncCallback, converter, onChange, onClear]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        event.preventDefault();

        const target = event.target;

        if (formatter) {
            if (!target.value) {
                formatStateRef.current = { oldInput: target.value, oldSelectionStart: target.selectionStart, oldSelectionEnd: target.selectionEnd };
            }
            else {
                const result = formatter(target.value, { partial: true });

                if (result !== undefined) {
                    target.value = result;
                    advanceCaret(target, symbols);
                    formatStateRef.current = { oldInput: target.value, oldSelectionStart: target.selectionStart, oldSelectionEnd: target.selectionEnd };
                }
                else {
                    target.value = formatStateRef.current.oldInput || "";
                    target.setSelectionRange(formatStateRef.current.oldSelectionStart || 0, formatStateRef.current.oldSelectionEnd || 0);
                }
            }
        }

        commitInput(target.value);
    };

    const handleBlur = (event: React.FocusEvent<HTMLInputElement>): void => {
        if (clearOnBlur) {
            clear();
        }
        else if (formatter) {
            // perform a non-partial formatting check on lost focus
            const target = event.target;
            const result = formatter(target.value, { partial: false });

            if (result !== undefined && result !== target.value) {
                target.value = result;
                commitInput(result);
            }
        }

        onBlur?.(event);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
        const target = event.target as HTMLInputElement;

        if (event.key === "Escape") {
            if (enableClear) {
                clear();
            }
        }
        else if (event.key === "Backspace") {
            handleBackspace(target, symbols);
        }
        else if (event.key === "Delete") {
            handleDelete(target, symbols);
        }
        else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && !isValidKey(event.key, alphanumeric, number, symbols)) {
            event.preventDefault();
        }
    };

    const showClear = enableClear && !!displayValue;

    const inputElement = (
        <input
            id={id}
            ref={inputRef}
            autoComplete={autocomplete}
            autoFocus={autofocus}
            className={buildClasses(
                "form-control",
                "form-input",
                "fw-bold",
                "text-secondary",
                invalid ? "is-invalid" : "",
                valid ? "is-valid" : "",
                borderVisibility === "hidden" ? "border-0 shadow-none" : "",
                borderVisibility === "interactive" ? "interactive" : "",
                placeholderItalics ? "italic" : ""
            )}
            disabled={disabled}
            max={max}
            maxLength={typeof maxLength === "string" ? parseInt(maxLength, 10) : maxLength}
            placeholder={placeholder}
            type={type}
            value={displayValue}
            onBlur={handleBlur}
            onChange={handleChange}
            onFocus={onFocus}
            onKeyDown={handleKeyDown}
        />
    );

    if (!icon) {
        return inputElement;
    }

    const iconElement = showClear
        ? <i className="bi-x" style={{ cursor: "pointer" }} onClick={clear} />
        : <span className={iconColor ? `text-${iconColor}` : undefined}><CIcon icon={icon} /></span>;

    return (
        <div className="input-group form-input-group">
            {inputElement}
            <div className="input-group-append">
                <span className="input-group-text bg-transparent">
                    {iconTooltip && !showClear ? <CTooltip text={iconTooltip}>{iconElement}</CTooltip> : iconElement}
                </span>
            </div>
        </div>
    );
}

export default forwardRef(CFormInput);
