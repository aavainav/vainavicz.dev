import axios, { type ResponseType } from "axios";

export type RequestInterceptorFunction = (context?: IRequestInterceptorContext) => void;
export type ResponseHeaders = { [key: string]: string | string[] | null };
export type RequestErrorArgs = {
    readonly code: RequestErrorCode;
    readonly message: string;
    readonly request: IRequest;
    readonly response?: IResponse;
    readonly data?: any;
};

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

export interface IRequestBuilder {
    (options: IRequestOptions): IRequest;
}

export interface IResponseContent {
    readonly headers: ResponseHeaders;
    readonly status: number;
    readonly data: any;
}

export interface IRequestInterceptorContext {
    readonly request: IRequest;
    readonly next: RequestInterceptorFunction;
    readonly resolve: (response: IResponseContent) => void;
    readonly reject: (error: RequestError) => void;
}

export interface IRequestInterceptor {
    (context: IRequestInterceptorContext): void;
}

export interface IRequest {
    readonly id: string;
    readonly options: IRequestOptions;

    invoke(): Promise<IResponse>;
    use(interceptor: IRequestInterceptor): IRequest;
    withHeader(name: string, value: string): IRequest;
}

/** Defines options for an HTTP request. */
export interface IRequestOptions {
    /** An indicator to determine if a request requires authentication. In most cases this will be true but for the login we do not need authentication. */
    readonly requireAuthentication: boolean;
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

const defaultTimeout = 10000;

/** Create a new request client object for creating HTTP requests. */
export function createRequestClient(): IRequestClient {
    return {
        request(options: IRequestOptions): IRequest {
            return new RequestInstance(options);
        }
    };
}

/** Determines if the specified response status code is expected by the provided request. */
export function isExpectedStatus(request: IRequest, status: number): boolean {
    if (!request.options.expectedStatus) {
        return status >= 200 && status < 300;
    }

    return Array.isArray(request.options.expectedStatus)
        ? request.options.expectedStatus.indexOf(status) > -1
        : request.options.expectedStatus(status);
}

export class RequestError extends Error {
    private readonly __isRequestError = true;

    readonly code: RequestErrorCode;
    readonly request: IRequest;
    readonly response?: IResponse;
    readonly data?: any;

    constructor(args: RequestErrorArgs) {
        super(args.message);
        Object.setPrototypeOf(this, RequestError.prototype);
        this.name = "RequestError";
        this.code = args.code;
        this.request = args.request;
        this.response = args.response;
        this.data = args.data;
    }

    static isRequestError(err: Error): err is RequestError {
        return (<RequestError>err).__isRequestError;
    }
}

const enum Headers {
    requestId = "X-Request-ID"
}

function toResponseHeaders(headers: unknown): ResponseHeaders {
    if (!headers || typeof headers !== "object") {
        return {};
    }

    if (typeof (headers as { toJSON?: (force?: boolean) => unknown }).toJSON === "function") {
        return (headers as { toJSON: (force?: boolean) => unknown }).toJSON(true) as ResponseHeaders;
    }

    return headers as ResponseHeaders;
}

class RequestInstance implements IRequest {
    readonly id: string;
    readonly options: IRequestOptions;

    constructor(
        options: IRequestOptions, 
        private readonly requestInterceptors: IRequestInterceptor[] = []) {

        const requestId = options.headers?.[Headers.requestId] || crypto.randomUUID();
        this.options = {
            ...options,
            headers: {
                ...(options.headers || {}),
                "X-Request-ID": requestId
            }
        };
        
        this.id = requestId;
    }

    async invoke(): Promise<IResponse> {
        return RequestInstance.executeInterceptorPipeline(0, this, this.requestInterceptors);
    }

    use(interceptor: IRequestInterceptor): IRequest {
        return new RequestInstance(this.options, [...this.requestInterceptors, interceptor]);
    }

    withHeader(name: string, value: string): IRequest {
        const options = {
            ...this.options,
            headers: !this.options.headers ? { [name]: value } : {
                ...this.options.headers,
                [name]: value
            }
        };

        return new RequestInstance(options, this.requestInterceptors);      
    }

    private static async dispatch(currentRequest: IRequest): Promise<IResponse> {
        const response = await axios.request({
            url: currentRequest.options.url,
            method: currentRequest.options.method || "GET",
            headers: currentRequest.options.headers,
            data: currentRequest.options.data,
            timeout: currentRequest.options.timeout || defaultTimeout,
            responseType: currentRequest.options.responseType,
            validateStatus: status => isExpectedStatus(currentRequest, status)
        });

        return {
            request: currentRequest,
            headers: toResponseHeaders(response.headers),
            status: response.status,
            data: response.data
        };
    }

    private static executeInterceptorPipeline(currentIndex: number, currentRequest: IRequest, interceptors: IRequestInterceptor[]): Promise<IResponse> {
        if (currentIndex >= interceptors.length) {
            return RequestInstance.dispatch(currentRequest);
        }

        const interceptor = interceptors[currentIndex];

        return new Promise((resolve, reject) => {
            const context: IRequestInterceptorContext = {
                request: currentRequest,
                next: (updatedContext?: Partial<IRequestInterceptorContext>) => {
                    const nextRequest = updatedContext?.request || currentRequest;;
                    RequestInstance.executeInterceptorPipeline(currentIndex + 1, nextRequest, interceptors)
                        .then(resolve)
                        .catch(reject);
                },
                resolve: (content) => {
                    resolve({
                        request: currentRequest,
                        headers: content.headers,
                        status: content.status,
                        data: content.data
                    });
                },
                reject: (error) => {
                    reject(error);
                }
            };

            try {
                interceptor(context);
            } catch (error) {
                reject(error);
            }
        });
    }
}