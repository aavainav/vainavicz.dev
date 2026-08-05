import { IRequestInterceptorContext } from "@api/core";

/** An interceptor that will inject an api token into the header for scion api requests. */
export function useScionAuthentication(context: IRequestInterceptorContext) {
    if (!context.request.options.requireAuthentication) {
        context.next();
        return;
    }

/*     const currentSession = sessionService.currentSession;
    if (!currentSession) {
        context.reject(new RequestError({ 
            code: RequestErrorCode.clientError, 
            message: "A current session is required in order to send an authorized api request.",
            request: context.request 
        }));
        
        return;
    } */

    context.next({
        ...context,
        request: context.request.withHeader("ApiKey", ``)
    });
}