import { IRequestInterceptorContext, RequestError, RequestErrorCode } from "@api/core";
import { verifyToken } from "@common/jwt";

import { INavigationService, ISessionService } from "../services";

/**
 * An authorization interceptor that will check the session token before the request is sent.
 */
export async function useAuthorization(context: IRequestInterceptorContext, navigationService: INavigationService, sessionService: ISessionService) {
    if (!context.request.options.requireAuthentication) {
        context.next();
        return;
    }

    const currentSession = sessionService.currentSession;
    if (!currentSession) {
        context.reject(new RequestError({ 
            code: RequestErrorCode.clientError, 
            message: "A current session is required in order to send an authorized api request.",
            request: context.request 
        }));
        
        return;
    }

    const result = await verifyToken(currentSession.accessToken);
    if (result.error) {
        context.reject(new RequestError({ 
            code: RequestErrorCode.clientError, 
            message: "The authentication token has expired. Please sign in again.",
            request: context.request 
        }));
        
        navigationService.navigateTo("/login", { replace: true });
    }

    context.next({
        ...context,
        request: context.request.withHeader("Authorization", `Bearer ${currentSession.accessToken}`)
    });
}