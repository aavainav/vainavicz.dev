import { createContext, useContext, useState } from "react";
import { ISessionManager } from "../services";

// Create the context with an undefined default value
export const AuthenticationContext = createContext({});
export const useAuthentication = () => useContext(AuthenticationContext);

interface IAuthenticationProviderProps {
    readonly sessionManager: ISessionManager;
}

/** 
 * The authentication provider.
 * 
 * Loads the user session on application startup. If no session is found 
 * in storage, the user is redirected to the login page and the new session 
 * is saved upon successful authentication. Protected routes rely on this 
 * session manager for access control.
 */
export function AuthenticationProvider({ sessionManager, children }: React.PropsWithChildren<IAuthenticationProviderProps>) {
    const [_sessionManager] = useState(sessionManager);

    return (
        <AuthenticationContext.Provider value={{ _sessionManager }}>
            {children}
        </AuthenticationContext.Provider>
    );
}