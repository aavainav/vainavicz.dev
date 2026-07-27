import { createContext, useState } from "react";

// Create the context with an undefined default value
export const AuthenticationContext = createContext<IServiceCollection | undefined>(undefined);

interface IAuthenticationProviderProps {
}

export function AuthenticationProvider({ children }: React.PropsWithChildren<IAuthenticationProviderProps>) {
    const [userSession, setUserSession] = useState(() => );

    return (
        <AuthenticationContext.Provider value={{ userSession }}>
            {children}
        </AuthenticationContext.Provider>
    );
}