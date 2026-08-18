import React, { useEffect, useState } from "react";
import { CSpinner } from "../spinner";

export const CAsyncResultContext = React.createContext<IInjectedResult | undefined>(undefined);

export interface IInjectedResult<TResult = any> {
    /** The result of the async operation. */
    readonly result: TResult;
}

export interface IAsyncOperation<TReturn = any> {
    (): Promise<TReturn>;
}

type CAsyncRenderFunction<TResult = any> = (result: TResult) => React.ReactNode;

interface ICAsyncLoaderProps<TResult = any> {
    /** An indicator on whether to inject the result of the async op into the child component; default to true. */
    readonly inject?: boolean;
    /** The async operation. */
    readonly op: IAsyncOperation;
    /** The children nodes, or a render function. */
    readonly children?: React.ReactNode | CAsyncRenderFunction;
}

function resolveComponent<TResult>(children: React.ReactNode | CAsyncRenderFunction, result: IInjectedResult<TResult> | undefined): React.ReactNode {
    return typeof children === "function" 
        ? children(result?.result) 
        : children;
}

export default function CAsyncLoader<TResult = any>({ children, inject = false, op }: ICAsyncLoaderProps): React.JSX.Element {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<IInjectedResult | undefined>(undefined);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        // Prevent state updates if component unmounts
        let isMounted = true; 

        const load = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await op();
                if (isMounted) setResult({ result: data });
            } catch (err) {
                if (isMounted) setError(err);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        load();

        return () => { isMounted = false; };
    }, [op]);

    const resolvedChildren = resolveComponent<TResult>(children, result);

    // If inject is true, we provide the result to the context
    // If inject is false, we provide null or just don't wrap in Provider
    const content = inject ? (
        <CAsyncResultContext.Provider value={result}>
            {resolvedChildren}
        </CAsyncResultContext.Provider>
    ) : (
        <>{resolvedChildren}</>
    );

    if (loading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing data...</span>
            </div>
        );
    }

    if (error) return <div>Error: {error.message || String(error)}</div>;

    return <>{content}</>;
};