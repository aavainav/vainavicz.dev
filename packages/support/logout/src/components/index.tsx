import React, { useEffect, useState } from "react";
import { useService } from "@common/react";
import { INavigationService, ISessionService } from "@support/workbench";

import { ILogoutService } from "../services";

/** Defines the logout component. */
export default function Logout(): React.JSX.Element {
    const logoutService = useService<ILogoutService>(ILogoutService);
    const navigationService = useService<INavigationService>(INavigationService);
    const sessionService = useService<ISessionService>(ISessionService);

    const [loggingOut, setLoggingOut] = useState<boolean>(false);
    const [logoutMessage, setLogoutMessage] = useState<string>("Logging out...");
    const [logoutError, setLogoutError] = useState<string>("");

    useEffect(() => {
        let isMounted = true;

        async function doLogout() {
            try {
                const result = await logoutService.logout();

                if (isMounted) {
                    if (result?.error) {
                        setLogoutError(result.error);
                        setLogoutMessage("Failed to log out. Please try again.");
                    } else {
                        setLogoutMessage("Successfully logged out.");
                    }
                }
            } catch (error: any) {
                if (isMounted) {
                    setLogoutError(error.message || "An unexpected error occurred.");
                    setLogoutMessage("Failed to log out.");
                }
            } finally {
                if (isMounted) {
                    // clear the session storage and then navigate to the login page.
                    await sessionService.clearSession();
                    navigationService.navigateTo("/login", { replace: true });
                    setLoggingOut(false);
                }
            }
        }

        doLogout();

        return () => {
            isMounted = false;
        };
    }, [logoutService]);

    const shouldDisplayMessage = loggingOut || (!loggingOut && logoutError !== "");

    return (
        <div>
            {shouldDisplayMessage && (
                <p>{logoutMessage}</p>
            )}
        </div>
    );
}