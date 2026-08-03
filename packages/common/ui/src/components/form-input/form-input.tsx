import React from "react";
import { IFilterable } from "../../utils/filterable";
import { buildClasses } from "../../utils/class-names";

export type CFormInputBorderVisibility = "visible" | "hidden" | "interactive";
export type CFormInputType = "text" | "number" | "email" | "password" | "tel" | "date";

/** An async callback that gets invoked whenever the input changes. */
export interface IAsyncCallback<TResult = any> {
    /** The minimum number of characters before the input callback is invoked. */
    readonly minChars?: number;
    /** An optional callback that will be invoked on a successful callback operation. */
    readonly result?: (value: TResult) => void;
    /** 
     * A callback that will be invoked when the input has changed. Return a truthy value if successful or a falsy value if not. 
     * Users should either listen for the 'result' event or provide a result callback to handle the result of the operation.
     * @param {string} input - The raw input from the element.
     * @param {*} value - The converted value that is bound to the vue model.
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
     * @param {*} value - The converted value that is bound to the vue model.
     */
    readonly filter: (input: string, value: any, data: TData) => boolean;
}

interface ICFormInputProps {
    /** The unique identifier for the input element. */
    readonly id: string;
    /** The async callback to invoke when the input changes. */
    readonly asyncCallback?: IAsyncCallback<any>;
    /** The autocomplete attribute for the input element. */
    readonly autocomplete?: React.HTMLInputAutoCompleteAttribute;
    /** The visibility of the input's border. */
    readonly borderVisibility?: CFormInputBorderVisibility;
    /** Whether the input is disabled. */
    readonly disabled?: boolean;
    /** The filter target for the input element. */
    readonly filterTarget?: IFormInputFilterTarget<any>;
    /** An indicator that the input is invalid. Default to false. */
    readonly invalid?: boolean;
    /** The placeholder text for the input element. */
    readonly placeholder?: string;
    /** Whether the placeholder text should be displayed in italics. */
    readonly placeholderItalics?: boolean;
    /** The type of the input element. */
    readonly type?: CFormInputType;
    /** The value of the input element. */
    readonly value?: any;
    /** The lost focus event handler for the form input. */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** Change handler for the form input. */
    onChange?: (value: string) => void;
    /** Focus handler for the form input. */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

}

export default function CFormInput({ 
    id, 
    asyncCallback, 
    autocomplete = "on", 
    borderVisibility, 
    disabled, 
    filterTarget,
    invalid = false,
    placeholder, 
    placeholderItalics, 
    type, 
    value = "",
    onBlur,
    onChange, 
    onFocus 
}: ICFormInputProps): React.JSX.Element {

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        event.preventDefault();
        
        onChange?.(event.target.value);
    };

    return (
        <input 
            id={id} 
            autoComplete={autocomplete}
            className={buildClasses(
                "form-control",
                "form-input",
                "fw-bold",
                "text-secondary",
                invalid ? "is-invalid": ""
            )}
            disabled={disabled}
            placeholder={placeholder}
            type={type} 
            value={value} 
            onBlur={onBlur}
            onChange={handleChange} 
            onFocus={onFocus}
        />
    );
}