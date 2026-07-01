import axios from "axios";

export type ResponseHeaders = { [key: string]: string | string[] | null };

/** Represents an error while attempting to make a request. */
export enum RequestErrorCode {
    /** Indicates that an invalid response was received. */
    invalidResponse = "invalid-response",
    /** Indicates that the response for a request returned an http error status. */
    httpError = "http-error",
	/** Indicates that a request failed due to an error in the request client. */
    clientError = "client-error",
    /** Indicates that the request could not be made because the network is currently unavailable. */
    networkUnavailable = "network-unavailable",
    /** Indicates that the request could not be made because the target service is currently unavailable. */
	serviceUnavailable = "service-unavailable",    
	/** A request has timed out while waiting for a response. */
	timeout = "timeout"
}

export interface IRequestClient {
    readonly request: IRequestBuilder;
}

export interface IRequest {
    readonly id: string;
    readonly options: IRequestOptions;

    invoke(): IRequestPromise;
    use(interceptor: IRequestInterceptor): IRequest;
    
    /** A helper function that will append a header to the request. */
    withHeader(name: string, value: string): IRequest;
    /** 
     * A helper function to add an interceptor that will be called immediately after invoke. 
     * Note: response interceptors used against the request promise will be invoked after interceptors added using this function.
     */
    withResponseInterceptor(interceptor: IResponseInterceptor): IRequest;
}

/** Defines options for an HTTP request. */
export interface IRequestOptions {
    /** The HTTP verb for the request; if not provided, the default is GET. */
    readonly method?: "GET" | "PATCH" | "POST" | "PUT" | "DELETE";
    /** The url for the request. */
    readonly url: string;
    /** Data to send as the request body. */
    readonly data?: any;
    /** The timeout (in milliseconds) when waiting for a response from the server; the default is 0 (no timeout).*/
    readonly timeout?: number;
    /** A set of headers for the request. */
    readonly headers?: { readonly [key: string]: string };
    /** 
     * Defines the expected status codes for a request. If a status is not one of the expected
     * status codes the request promise will be rejected with an http request error. This 
     * can either be an array of expected status codes or a function that returns true for
     * a given status code if it is expected. The default behavior is to resolve 2xx status 
     * codes and reject all others.
     */
    readonly expectedStatus?: number[] | ((status: number) => boolean);
    /** 
     * Defines the expected response type for a request; the default is json. When responseType is 'stream'
     * the response data will be a node stream.Readable object. Note: responseType 'stream' is only supported
     * in a node environment.
     */
    readonly responseType?: ResponseType;
}

export interface IResponse {
    readonly request: IRequest;
    readonly headers: ResponseHeaders;
    readonly status: number;
    readonly data: any;
}

export interface IResponseContent {
    readonly headers: ResponseHeaders;
    readonly status: number;
    readonly data: any;
}

interface IRequestInvoker {
    (request: IRequest): Promise<IInvokeResult>;
}

interface IInvokeResult {
    readonly request: IRequest;
    readonly response: IResponse;
}

/** Create a new request client object for creating HTTP requests. */
export function createClient(): IRequestClient {
    return {
        /** Invokes an HTTP request. */
        request(options: IRequestOptions): IRequest {
            // TODO: need to check if a network connection is available
            return injectRequestId(new RequestInstance(options, axiosInvoker));
        }
    };
}

function injectRequestId(request: IRequest): IRequest {
    if (!request.options.headers || !request.options.headers[Headers.requestId]) {
        return request.withHeader(Headers.requestId, generateId());
    }

    return request;
}

const axiosInvoker: IRequestInvoker = request => new Promise((resolve, reject) => {
    axios.request({
        url: request.options.url,
        method: request.options.method || "GET",
        headers: request.options.headers,
        data: request.options.data,
        timeout: request.options.timeout || defaultTimeout,
        responseType: request.options.responseType,
        validateStatus: status => isExpectedStatus(request, status)
    })
    .then(response => resolve({
        request,
        response: {
            request: request,
            headers: typeof response.headers.toJSON === "function" 
                ? response.headers.toJSON(true) as ResponseHeaders
                : {},
            status: response.status,
            data: response.data
        }
    }))
    .catch(error => {
        // note: the axios error will get thrown for responses that fail validateStatus (i.e. status codes not specified as an expected status)
        if (axios.isAxiosError(error)) {
            if (error.response) {
                reject(createErrorForResponse(
                    request, 
                    {
                        headers: typeof error.response.headers.toJSON === "function" 
                            ? error.response.headers.toJSON(true) as ResponseHeaders
                            : {},
                        status: error.response.status,
                        data: error.response.data
                    }, 
                    error.message));
            }
            else if (error.code === "ECONNABORTED") {
                reject(new RequestError({
                    code: RequestErrorCode.timeout, 
                    message: error.message,
                    request: request
                }));                        
            }
            else {
                reject(new RequestError({
                    code: RequestErrorCode.clientError, 
                    message: error.message,
                    request: request
                }));
            }
        }
        else {
            // should never get here...
            reject(new Error(`Unexpected error from Axios (${error.message})`));
        }
    });
});

class RequestInstance implements IRequest {
    constructor(
        readonly options: IRequestOptions,
        private readonly invoker: IRequestInvoker,
        private readonly requestInterceptors: IRequestInterceptor[] = [],
        private readonly responseInterceptors: IResponseInterceptor[] = []) {
    }

    get id(): string {
        const id = this.options.headers && this.options.headers[Headers.requestId];
        if (!id) {
            throw new Error("Request does not have an id.");
        }

        return id;
    }

    invoke(): IRequestPromise {
        return RequestInstance.invokeRequest(this, this.invoker, this.requestInterceptors, this.responseInterceptors);
    }

    use(interceptor: IRequestInterceptor): IRequest {
        return new RequestInstance(this.options, this.invoker, [...this.requestInterceptors, interceptor], this.responseInterceptors);
    }

    withHeader(name: string, value: string): IRequest {
        const options = {
            ...this.options,
            headers: !this.options.headers ? { [name]: value } : {
                ...this.options.headers,
                [name]: value
            }
        };

        return new RequestInstance(options, this.invoker, this.requestInterceptors, this.responseInterceptors);      
    }

    withResponseInterceptor(interceptor: IResponseInterceptor): IRequest {
        return new RequestInstance(this.options, this.invoker, this.requestInterceptors, [...this.responseInterceptors, interceptor]);
    }

    private static invokeRequest(request: IRequest, invoker: IRequestInvoker, requestInterceptors: IRequestInterceptor[], responseInterceptors: IResponseInterceptor[]): IRequestPromise {
        const promise = requestInterceptors.length > 0
            ? RequestInstance.invokeRequestInterceptors(request, invoker, requestInterceptors)
            : invoker(request);

        const requestPromise = promise
            .then(result => {
                // verify that any modifications to the request are done properly
                if (!RequestInstance.verifyRequest(result.request)) {
                    throw new Error("Invalid request object.");
                }

                return RequestInstance.invokeResponseInterceptors({
                    request: new RequestInstance(request.options, invoker, requestInterceptors, responseInterceptors),
                    interceptors: responseInterceptors,
                    response: result.response
                });
            })
            .catch(error => {
                if (RequestError.isRequestError(error)) {
                    return RequestInstance.invokeResponseInterceptors({
                        request: new RequestInstance(request.options, invoker, requestInterceptors, responseInterceptors),
                        interceptors: responseInterceptors,
                        error
                    });
                }

                throw error;
            });

        return Object.assign(requestPromise, { 
            thenUse: (interceptor: IResponseInterceptor) => {
                responseInterceptors = [...responseInterceptors, interceptor];
                return <IRequestPromise>requestPromise;
            }
        });     
    }

    private static invokeResponseInterceptors(args: { request: IRequest; interceptors: IResponseInterceptor[]; response?: IResponse; error?: RequestError }): Promise<IResponse> {
        return new Promise<IResponse>((resolve, reject) => {
            let i = 0;
            let current: IResponseInterceptorContext;
            const end: ResponseInterceptorFunction = context => {
                current = context || current;
                if (current.response && current.error) {
                    throw new Error("response and error should not both be defined; if an error occurred pass the response to the RequestError.");
                }

                i = args.interceptors.length;
                if (current.response) {
                    resolve(current.response);
                }
                else if (current.error) {
                    reject(current.error);
                }
                else {
                    reject(new RequestError({
                        code: RequestErrorCode.clientError,
                        message: "Response context does not define a response or error object.",
                        request: args.request
                    }));
                }
            };
            const next: ResponseInterceptorFunction = context => {
                current = context || current;
                if (args.interceptors.length > i) {
                    const fn = args.interceptors[i++];
                    fn(current);

                    if (!fn.length) {
                        // manually invoke next if the interceptor function does not accept any arguments
                        next(current);
                    }
                }
                else {
                    end(current);
                }
            };
    
            next({
                request: args.request,
                next,
                end,
                response: args.response,
                error: args.error
            }); 
        });
    }

    private static invokeRequestInterceptors(request: IRequest, invoker: IRequestInvoker, interceptors: IRequestInterceptor[]): Promise<IInvokeResult> {
        return new Promise<IInvokeResult>((resolve, reject) => {
            let i = 0;
            let done = false;
            let current: IRequestInterceptorContext;
            const next: RequestInterceptorFunction = context => {
                current = context || current;
                if (!done) {
                    if (interceptors.length > i) {
                        const fn = interceptors[i++];
                        fn(current);

                        if (!fn.length) {
                            // manually invoke next if the interceptor function does not accept any arguments
                            next(current);
                        }
                    }
                    else {
                        // after invoking all the interceptors make the axios request
                        done = true;
                        // the request interceptors may have modified the request so pass the request from the context instead of using 'this'
                        invoker(current.request)
                            .then(resolve)
                            .catch(reject);
                    }
                }
            };

            next({
                request,
                next,
                resolve: response => {
                    done = true;
                    // check the response status to make sure it is an expected status; if so, resolve otherwise reject
                    if (isExpectedStatus(request, response.status)) {
                        resolve({
                            request,
                            response: {
                                request: request,
                                headers: response.headers,
                                status: response.status,
                                data: response.data
                            }
                        });
                    }
                    else {
                        reject(createErrorForResponse(request, response));
                    }            
                },
                reject: error => {
                    done = true;
                    reject(error);
                }
            });
        });
    }

    /** 
     * Verify that the provided request is a request instance and that the request interceptor
     * instances are the same as the current instance. This is important because request interceptors
     * can modify/override a request but the internal state should carry forward. For example, a request
     * interceptor is expected to modify the request as follows:
     * 
     *     context.next({
     *         ...context,
     *         request: {
     *             ...context.request 
     *             // override request
     *         }
     *     })
     * 
     * -- OR --
     * 
     *     context.next({
     *         ...context,
     *         request: context.withHeader() // or some other helper extension function
     *     })
     */
    private static verifyRequest(request: IRequest): request is RequestInstance {
        return (<RequestInstance>request).requestInterceptors !== undefined && 
            (<RequestInstance>request).responseInterceptors !== undefined && 
            (<RequestInstance>request).options !== undefined;
    }
}