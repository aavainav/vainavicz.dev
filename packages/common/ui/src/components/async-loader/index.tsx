import * as React from "react";

export interface IAsyncOperation<TReturn = any> {
    (): Promise<TReturn>;
}

interface ICAsyncLoaderProps {
    /** Whether to disable caching of the async operation result. Defaults to false. */
    readonly disableCache: boolean;
    /** Whether to inject the async operation result into the component's props. Defaults to true. */
    readonly inject: boolean;
    /** The async operation to be executed. */
    readonly op: IAsyncOperation;
    /** The content to be rendered inside the async-loader. */
    readonly children?: React.ReactNode;
}

interface ICAsyncLoaderState {
    /** Whether the async operation is currently loading. */
    readonly loading: boolean;
    /** The result of the async operation, if successful. */
    readonly result?: any;
    /** The error message, if the async operation failed. */
    readonly error?: any;
}

export default class CAsyncLoader extends React.Component<ICAsyncLoaderProps, ICAsyncLoaderState> {
    static defaultProps: Partial<ICAsyncLoaderProps> = {
        disableCache: false,
        inject: true,
    };

    state: ICAsyncLoaderState = {
        loading: false,
    };

    componentDidMount() {
        this.load();
    }

    componentDidUpdate(prevProps: ICAsyncLoaderProps) {
        if (prevProps.op !== this.props.op) {
            this.load();
        }
    }

    load = async () => {
        this.setState({ loading: true, error: undefined });
        const { op } = this.props;

        op().then((result) => {
            this.setState({ loading: false, result });
        })
        .catch((error) => {
            this.setState({ loading: false, error });
        });
    }

    public render() {
        const { inject, children } = this.props;
        const { loading, result, error } = this.state;

        if (loading) {
            return <div>Loading...</div>;
        }

        if (error) {
            return <div>Error: {error.message || String(error)}</div>;
        }

        if (inject && result) {
            return (
                <div>
                    {React.Children.map(children, child => {
                        if (React.isValidElement(child)) {
                            // This injects a prop named 'result' into child components.
                            return React.cloneElement(child, { result } as any);
                        }
                        return child;
                    })}
                </div>
            );
        }

        return <div>{children}</div>;
    }
}