import { defineComponent, h, PropType, ref, watch } from "vue";
import { Filter, IFilterable, IFilterRef } from "../utilities/filterable";

export type IconColor = 
    "primary" | 
    "secondary" | 
    "success" | 
    "info" | 
    "warning" | 
    "danger" | 
    "light" | 
    "dark";

export type InputAutocomplete = "off" | "on";
export type InputFontWeight = "normal" | "bold";
export type InputType = "text" | "number" | "email" | "date";
type ComponentEvents = "change" | "clear" | "input" | "keydown" | "keypress" | "result" | "update:value";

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

export interface IFieldInputFilterTarget<TData> {
    /** The minimum number of characters before the filter is applied to the target. */
    readonly minChars?: number;
    /** Allows preparing the input value before the filter is applied; the value returned is the input that will be passed to the current filter. */
    readonly prepare?: (input: string) => string;
    readonly target: IFilterable<TData>;
    readonly filter: (input: string, value: any, data: TData) => boolean;
}

interface IInputFormatHandler {
    formatInput(target: HTMLInputElement, partial: boolean): void;
}

export interface IFieldInputComponent {
    focus(): void;
}

export interface IFormatOptions {
    readonly partial: boolean;
}

export interface IInputFormatter {
    (value: string, options: IFormatOptions): string | undefined;
}

export interface IValueConverter {
    readonly toPropertyValue?: (value: string) => any;
    readonly fromPropertyValue?: (value: any) => string;
}

const defaultMinChars = 3;

class InputFormatHandler implements IInputFormatHandler {
    private oldInput = "";
    private oldSelectionStart: number | null;
    private oldSelectionEnd: number | null;

    constructor(
        private readonly formatter: IInputFormatter,
        private readonly symbols: string[]) {
    }

    formatInput(target: HTMLInputElement, partial: boolean): void {
        if (!target.value) {
            this.captureInputState(target);
            return;
        }

        const result = this.formatter(target.value, { partial });
        if (result !== undefined) {
            target.value = result;
            this.advanceCaret(target);
            this.captureInputState(target);
        }
        else {
            this.resetInputState(target);
        }
    }

    private advanceCaret(target: HTMLInputElement): void {
        if (target.selectionStart === target.selectionEnd) {
            let index = target.selectionStart || 0;
            while (index < target.value.length - 1 && this.isSymbol(target.value[index + 1])) {
                index++;
            }

            // move the caret forward past any symbols in the string
            target.setSelectionRange(index, index);
        }
    }

    private captureInputState(target: HTMLInputElement): void {
        this.oldInput = target.value;
        this.oldSelectionStart = target.selectionStart;
        this.oldSelectionEnd = target.selectionEnd;
    }

    private resetInputState(target: HTMLInputElement): void {
        target.value = this.oldInput || "";
        target.setSelectionRange(this.oldSelectionStart || 0, this.oldSelectionEnd || 0);
    }

    private isSymbol(char: string): boolean {
        return this.symbols.indexOf(char) > -1;
    }
}

class FieldInput {
    private currentFilter?: IFilterRef<any>;
    private cancel = () => {};
    
    readonly input = ref("");

    constructor(
        private readonly alphanumeric: boolean,
        private readonly number: boolean,
        private readonly symbols: string[],
        private readonly formatter: IInputFormatter | undefined,
        private readonly converter: IValueConverter | undefined,
        private readonly async: IAsyncCallback | undefined,
        private readonly filterFor: IFieldInputFilterTarget<any> | undefined,
        private readonly emit: (event: ComponentEvents, ...args: any[]) => void,
        value: any) {
        this.updateInput(value);
    }

    get isAsync(): boolean {
        return !!this.async;
    }

    clear(): void {
        this.setInput("");
        this.emit("clear");
    }

    isAlphanumeric(key: string): boolean {
        const value = key.length === 1 ? key.charCodeAt(0) : 0;
        return (value >= 65 && value <= 90) || (value >= 97 && value <= 122);
    }

    isNumeric(key: string): boolean {
        const value = key.length === 1 ? key.charCodeAt(0) : 0;
        return value >= 48 && value <= 57;
    }

    isSymbol(char: string): boolean {
        return this.symbols.indexOf(char) > -1;
    }

    isValidKey(key: string): boolean {
        // first check if any key/character is allowed
        if (this.number && this.alphanumeric && !this.symbols.length) {
            return true;
        }

        return this.isSymbol(key)
            || (this.number && this.isNumeric(key)) 
            || (this.alphanumeric && this.isAlphanumeric(key));
    }

    setInput(input: string): void {
        if (this.input.value === input) {
            return;
        }

        this.input.value = input;

        // convert the input value to the expected model property value -- this is useful when converting to a different type or when formatting needs to be removed
        const value = this.converter && this.converter.toPropertyValue 
            ? this.converter.toPropertyValue(input) 
            : input;

        // emit the event before performing any async operations
        // pass the property value so it can be bound to the model
        this.emit("update:value", value);
        // emit the input value as displayed in the input element
        this.emit("input", input);
        
        this.cancel();
        // apply a filter if a filter target was associated with the input
        this.applyFilter(input, value);

        if (!this.input.value) {
            this.clear();
            return;
        }

        if (!this.async || this.input.value.length < (this.async.minChars || defaultMinChars)) {
            return;
        }

        const cancel = new Promise<void>((resolve) => this.cancel = resolve);
        Promise.race([cancel, this.async.input(this.input.value, value)]).then(result => {
            if (result && this.input) {
                if (this.async!.result) {
                    this.async!.result(result);
                }

                this.emit("result", result);
            }
        });
    }

    updateInput(value: any): void {
        this.input.value = this.getInputValue(value);
    }

    private applyFilter(input: string, value: any): void {
        if (this.filterFor) {
            const removeFilter = () => {
                if (this.currentFilter) {
                    this.currentFilter.remove();
                    this.currentFilter = undefined;
                }
            };

            if (input && (!this.filterFor.minChars || input.length >= this.filterFor.minChars)) {
                input = this.filterFor.prepare && this.filterFor.prepare(input) || input;
                const filterFor = this.filterFor;
                setTimeout(() => {
                    if (!input) {
                        removeFilter();
                    }
                    else {
                        const filter = filterFor.filter;
                        const predicate: Filter<any> = data => filter(input, value, data);

                        if (this.currentFilter) {
                            this.currentFilter.replace(predicate);
                        }
                        else {
                            this.currentFilter = filterFor.target.applyFilter(predicate);
                        }
                    }
                }, 
                0);
            }
            else {
                removeFilter();
            }
        }
    }

    private formatValue(value: string, partial: boolean): string {
        // if the formatter fails to format the value return the original value
        return this.formatter ? this.formatter(value, { partial }) || value : value;
    }

    private getInputValue(value: any): string {
        let input = "";

        if (value !== undefined) {
            if (this.converter && this.converter.fromPropertyValue) {
                input = this.converter.fromPropertyValue(value);
            }
            else {
                if (value.toString === undefined) {
                    throw new Error(`Invalid value type (${typeof value}), a value converter is expected.`);
                }

                input = value.toString();
            }
        }

        return this.formatValue(input, /* partial */ true);
    }
}

export default defineComponent({
    name: "FFieldInput",
    emits: ["change", "clear", "input", "keydown", "keypress", "keyup", "result", "update:value"],
    props: {
        id: { type: String },
        placeholder: { type: String },
        placeholderItalic: { type: Boolean, default: false },
        icon: { type: String },
        iconColor: { type: String as PropType<IconColor> },
        iconTooltip: { type: String },
        fontWeight: { type: String as PropType<InputFontWeight>, default: "bold" },
        async: { type: Object as PropType<IAsyncCallback> },
        converter: { type: Object as PropType<IValueConverter> },
        formatter: { type: Function as PropType<IInputFormatter> },
        filterFor: { type: Object as PropType<IFieldInputFilterTarget<any>> },
        autocomplete: { type: String, default: "on" },
        type: { type: String as PropType<InputType>, default: "text" },
        alphanumeric: { type: Boolean, default: true },
        number: { type: Boolean, default: true },
        symbols: { type: Array as PropType<Array<string>>, default: () => [] },
        autofocus: { type: Boolean, default: false },
        clearOnBlur: { type: Boolean, default: false },
        enableClear: { type: Boolean, default: false },
        max: { type: [Number, String] },
        maxlength: { type: [Number, String] },
        disabled: { type: Boolean, default: false },
        invalid: { type: Boolean, default: false },
        valid: { type: Boolean, default: false },
        value: { required: false },
    },
    methods: {
        focus: function () {
            if (this.$refs.input) {
                (<HTMLElement>this.$refs.input).focus();
            }
        }
    },
    setup: (props, context) => {
        const formatHandler: InputFormatHandler | undefined = props.formatter ? new InputFormatHandler(props.formatter, props.symbols) : undefined;
        const fieldInput = new FieldInput(
            props.alphanumeric, 
            props.number, 
            props.symbols, 
            props.formatter, 
            props.converter, 
            props.async, 
            props.filterFor,
            context.emit, 
            props.value);

        // watch for changes to the value and update the input
        watch(() => props.value, () => fieldInput.updateInput(props.value));

        return () => {
            const createInputElement = () => h("input", {
                id: props.id,
                type: props.type,
                disabled: props.disabled,
                // turn autocomplete off when async
                autocomplete: fieldInput.isAsync ? "off" : props.autocomplete,
                autofocus: props.autofocus,
                placeholder: props.placeholder,
                max: typeof props.max === "string" ? parseInt(props.max) : props.max,
                maxlength: typeof props.maxlength === "string" ? parseInt(props.maxlength) : props.maxlength,
                value: fieldInput.input.value,
                ref: "input",
                class: ["form-control", "form-input", "border-0", "bg-transparent", "ps-2", "pt-3", "pe-2", "pb-1", "rounded-0", "shadow-none", {
                    "fw-bold": props.fontWeight === "bold",
                    "fw-normal": props.fontWeight === "normal",
                    "is-invalid": props.invalid,
                    "is-valid": props.valid,
                    "italic": props.placeholderItalic
                }],
                onBlur: (event: FocusEvent) => {
                    if (props.clearOnBlur) {
                        fieldInput.clear();
                        return;
                    }

                    // perform a non-partial formatting check on lost focus
                    formatHandler?.formatInput(<HTMLInputElement>event.target, /* partial */ false);
                    fieldInput.setInput((<HTMLInputElement>event.target).value);
                },
                onChange: () => context.emit("change"),
                onKeydown: (event: KeyboardEvent) => {
                    //const target = <HTMLInputElement>event.target;
                    if (event.key === "Escape") {
                        if (props.enableClear) {
                            fieldInput.clear();
                        }
                    }
                    /* else if (event.key === "Backspace") {
                        handleBackspace(target, fieldInput);
                    }
                    else if (event.key === "Delete") {
                        handleDelete(target, fieldInput);
                    } */

                    context.emit("keydown", event);
                },
                onKeypress: (event: KeyboardEvent) => {
                    if (!fieldInput.isValidKey(event.key)) {
                        event.preventDefault();
                    }

                    context.emit("keypress", event);
                },
                onKeyup: (event: KeyboardEvent) => context.emit("keyup", event),
                onInput: (event: InputEvent) => {
                    formatHandler?.formatInput(<HTMLInputElement>event.target, /* partial */ true);
                    fieldInput.setInput((<HTMLInputElement>event.target).value);
                }
            });

            return createInputElement();
        };
    }
});