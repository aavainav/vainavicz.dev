import React, { useEffect, useRef, useState } from "react";
import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { Login } from "./login";
import { ILoginService } from "../services";


/** Defines the component that handles loading any login settings for the login component. */
export default function LoginLoader(): React.JSX.Element {
    const hasLoadedRef = useRef(false);
    const isMountedRef = useRef(true);

    const loginService = useService<ILoginService>(ILoginService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        isMountedRef.current = true;

        if (!hasLoadedRef.current) {
            hasLoadedRef.current = true;

            const loadLoginSettings = async () => {
                setIsLoading(true);
                setErrorMessage(null);

                try {
                    await loginService.loadAgencies();
                } catch (error) {
                    if (isMountedRef.current) {
                        setErrorMessage(`There was an issue preparing the login settings: ${error}`);
                    }
                } finally {
                    if (isMountedRef.current) {
                        setIsLoading(false);
                    }
                }
            };

            loadLoginSettings();
        }

        return () => {
            isMountedRef.current = false;
        };
    }, []);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing login settings...</span>
            </div>
        );
    }

    return (<Login />);
}