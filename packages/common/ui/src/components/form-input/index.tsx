import * as React from "react";
import { IFilterable } from "../../utils/filterable";

export type InputAutocomplete = "off" | "on";
export type InputBorderVisibility = "visible" | "hidden" | "interactive";
export type InputType = "text" | "number" | "email" | "password" | "tel" | "date";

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
    readonly autocomplete?: InputAutocomplete;
    /** The visibility of the input's border. */
    readonly borderVisibility?: InputBorderVisibility;
    /** Whether the input is disabled. */
    readonly disabled?: boolean;
    /** The filter target for the input element. */
    readonly filterTarget?: IFormInputFilterTarget<any>;
    /** The label for the input element. */
    readonly label?: string;
    /** The placeholder text for the input element. */
    readonly placeholder?: string;
    /** Whether the placeholder text should be displayed in italics. */
    readonly placeholderItalics?: boolean;
    /** The type of the input element. */
    readonly type?: InputType;
    /** The value of the input element. */
    readonly value?: any;
    /** Change handler for the form input. */
    onChange?: (value: string) => void;
    /** Focus handler for the form input. */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

}

interface ICFormInputState {
}

export default class CFormInput extends React.Component<ICFormInputProps, ICFormInputState> {
    state: ICFormInputState = {
        value: this.props.value ?? ""
    };

    private handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        
        const value = event.target.value;
        this.setState({ value });
        this.props.onChange?.(value);
    };

    render() {
        const { id, disabled, label, placeholder, type, value, onFocus } = this.props;

        return (
            <div>
                <label htmlFor={id} className="form-label">
                    {label}
                </label>
                <input 
                    id={id} 
                    className="form-control"
                    placeholder={placeholder}
                    type={type} 
                    value={value} 
                    disabled={disabled}
                    onChange={this.handleChange} 
                    onFocus={onFocus}
                />
            </div>
        );
    }
}