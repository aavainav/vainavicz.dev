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

    static defaultState: ICAsyncLoaderState = {
        loading: false,
    };

    load = async () => {
        this.setState({ loading: true });

        const { op } = this.props;

        op().then((result) => {
            this.setState({ loading: false, result });
        })
        .catch((error) => {
            this.setState({ loading: false, error });
        });
    }

    public render() {
        const { inject } = this.props;
        const { loading, result, error } = this.state;

        this.load();

        if (loading) {
            return <div>Loading...</div>;
        }

        return (
            <div>
                {error && <div>Error: {error.message}</div>}
                {inject && result && <div>Result: {JSON.stringify(result)}</div>}
            </div>
        );
    }
}