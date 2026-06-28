import * as React from "react";

interface ICFormProps {
    /** Whether the form should be displayed inline. */
    readonly inline?: boolean;
    /** Whether the form is validated. */
    readonly validated?: boolean;
    /** The content to be rendered inside the form. */
    readonly children?: React.ReactNode;
}

interface ICFormState {
}

export default class CForm extends React.Component<ICFormProps, ICFormState> {
    static defaultProps: Partial<ICFormProps> = {
        inline: false,
        validated: false,
    };

    render() {
        const { inline, validated, children } = this.props;

        return (
            <div className={`c-form ${inline ? "c-form--inline" : ""} ${validated ? "c-form--validated" : ""}`}>
                {children}
            </div>
        );
    }
}