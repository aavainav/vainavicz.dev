import * as React from "react";

export type ContainerType = "default" | "fluid";

interface ICContainerProps {
    /** */
    readonly type?: ContainerType;
    /** The content to be rendered inside the card body. */
    readonly children?: React.ReactNode;
}

interface ICContainerState {
}

/** The basic container for layouts. The default container type is not fluid. */
export default class CContainer extends React.Component<ICContainerProps, ICContainerState> {
    static defaultProps: Partial<ICContainerProps> = {
        type: "default"
    };

    render() {
        const { children } = this.props;

        return (
            // TODO: handle fluid container style as well.
            <div className="c-container container">
                {children}
            </div>
        );
    }
}