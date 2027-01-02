import React, { Component } from "react";

/** Defines the error boundary's props. */
interface IErrorBoundaryProps {
    /** What it draws until any of it throws. */
    readonly children: React.ReactNode;
    /** What it draws in their place from then on. */
    readonly fallback: React.ReactNode;
}

/** Defines the error boundary's state. */
interface IErrorBoundaryState {
    /** Whether what it draws has thrown. */
    readonly hasFailed: boolean;
}

/** Keeps an error thrown as its children draw from taking the page down: it draws the fallback in their place, and React writes the error to the console. A class, as React has no hook for this. */
export class ErrorBoundary extends Component<IErrorBoundaryProps, IErrorBoundaryState> {
    readonly state: IErrorBoundaryState = { hasFailed: false };

    static getDerivedStateFromError(): IErrorBoundaryState {
        return { hasFailed: true };
    }

    render(): React.ReactNode {
        return this.state.hasFailed ? this.props.fallback : this.props.children;
    }
}
