import { IRequestInterceptorContext, RequestError, RequestErrorCode } from "@api/core";
import { ISessionService } from "../services";

/**
 * An interceptor that will inject the bearer token into the request header, if require authentication is true.
 * Most cases this will be true for calling ethos apis, but certain apis 
 */
export function useAuthentication(context: IRequestInterceptorContext, sessionService: ISessionService) {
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

    context.next({
        ...context,
        request: context.request.withHeader("Authorization", `Bearer ${currentSession.accessToken}`)
    });
}