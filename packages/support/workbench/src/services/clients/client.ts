import client, { IRequestOptions, IResponse, RequestError, RequestErrorCode } from "@api/core";
import { createService, Transient } from "@shrub/core";

import { IAlertService } from "../alert";
import { ICacheService } from "../cache";
//import { IWorkbenchOptions } from "../../options";

export const IClientService = createService<IClientService>("workbench-client-service");

/** 
 * A high-level code identifying the result of a client-server request. 
 * For scope and network related errors the workbench will automatically
 * alert the user of a problem.
 */
export enum ResultCode {
    /** The request was made successfully and an expected response was received. */
    success = "success",
    /** The request was made but rejected by the server due to lack of proper scope. */
    accessDenied = "access_denied",
    /** The request failed due to a network related issue (e.g. network unavailable or connection timed out); refer to the RequestError for a more specific reason. */
    networkError = "network_error",
    /** The request failed due to some other type of error; refer to the RequestError for more detail. */
    requestError = "request_error"
}

/** A service for invoking the application's api endpoint. */
export interface IClientService {
    delete(options: IDeleteOptions): Promise<IRequestResult>;
    get(urlOrOptions: string | IGetOptions): Promise<IRequestResult>;
    patch(options: IPatchOptions): Promise<IRequestResult>;
    post(options: IPostOptions): Promise<IRequestResult>;
    put(options: IPutOptions): Promise<IRequestResult>;
}

export interface IDeleteOptions {
    /** The url for the request relative to the app's api gateway. */
    readonly url: string;
    /** Query parameters to append to the url. */
    readonly params?: any;
    /** Optional to send with the DELETE request. */
    readonly data?: any;
    /** Defines the expected response status for the request; the default is any 2xx response. */
    readonly expectedStatus?: number[];
}

export interface IGetOptions {
    /** The url for the request relative to the app's api gateway. */
    readonly url: string;
    /** True if the results should be cached for future requests. */
    readonly cache?: boolean;
    /** Query parameters to append to the url. */
    readonly params?: any;
    /** Defines the expected response status for the request; the default is any 2xx response. */
    readonly expectedStatus?: number[];
}

export interface IPostOptions {
    /** The url for the request relative to the app's api gateway. */
    readonly url: string;
    /** Data for the request to POST. */
    readonly data: any;
    /** Defines the expected response status for the request; the default is any 2xx response. */
    readonly expectedStatus?: number[];
}

export interface IPatchOptions {
    /** The url for the request relative to the app's api gateway. */
    readonly url: string;
    /** Data for the request to PATCH. */
    readonly data?: any;
    /** Defines the expected response status for the request; the default is any 2xx response. */
    readonly expectedStatus?: number[];
}

export interface IPutOptions {
    /** The url for the request relative to the app's api gateway. */
    readonly url: string;
    /** Data for the request to PUT. */
    readonly data?: any;
    /** Defines the expected response status for the request; the default is any 2xx response. */
    readonly expectedStatus?: number[];
}

/** The result of the request. */
export interface IRequestResult {
    /** Identifies the type of result. */
    readonly code: ResultCode;
    /** A response object containing the server response if successful and is determined by the expected status for the request. */
    readonly response?: IResponse;
    /** A request error if the request failed. */
    readonly error?: RequestError;
}

@Transient
export class ClientService implements IClientService {
    constructor(
        @IAlertService private readonly alertService: IAlertService,
        @ICacheService private readonly cacheService: ICacheService
    ) { }

    async delete(options: IDeleteOptions): Promise<IRequestResult> {
        return this.request({
            requireAuthentication: true,
            method: "DELETE",
            url: this.absoluteUrl(options.url),
            data: options.data,
            expectedStatus: options.expectedStatus
        });
    }

    async get(urlOrOptions: string | IGetOptions): Promise<IRequestResult> {
        let expectedStatus: number[] | undefined;
        let cache = false;
        let url = "";

        if (typeof urlOrOptions === "string") {
            url = urlOrOptions;
        }
        else {
            url = urlOrOptions.url;
            cache = urlOrOptions.cache === true;
            expectedStatus = urlOrOptions.expectedStatus;

            if (urlOrOptions.params) {
                url = this.addQueryParameters(url, urlOrOptions.params);
            }
        }

        const options: IRequestOptions = {
            requireAuthentication: true,
            method: "GET",
            url: this.absoluteUrl(url),
            expectedStatus
        };

        if (cache) {
            const data = this.cacheService.get(url);
            if (data) {
                return Promise.resolve({
                    code: ResultCode.success,
                    response: {
                        request: client.request(options),
                        headers: {},
                        status: 200,
                        data
                    }
                });
            }
        }
        
        return this.request(options)
            .then(result => {
                if (cache && result.response && result.response.status === 200) {
                    this.cacheService.set(url, result.response.data);
                }

                return result;
            });
    }

    async patch(options: IPatchOptions): Promise<IRequestResult> {
        return this.request({
            requireAuthentication: true,
            method: "PATCH",
            url: this.absoluteUrl(options.url),
            data: options.data,
            expectedStatus: options.expectedStatus
        });
    }

    async post(options: IPostOptions): Promise<IRequestResult> {
        return this.request({
            requireAuthentication: true,
            method: "POST",
            url: this.absoluteUrl(options.url),
            data: options.data,
            expectedStatus: options.expectedStatus
        });
    }

    async put(options: IPutOptions): Promise<IRequestResult> {
        return this.request({
            requireAuthentication: true,
            method: "PUT",
            url: this.absoluteUrl(options.url),
            data: options.data,
            expectedStatus: options.expectedStatus
        });
    }

    //TODO: add base path url from the workbench options?
    private absoluteUrl(url: string): string {
        return new URL(url, "").href;
    }

    private async request(options: IRequestOptions): Promise<IRequestResult> {
        return client.request(options)
            .invoke()
            // TODO: add retry logic for network errors and 5xx responses.
            //.thenUse(retry({ attempts: 1, delay: 100, retryResponse: [500] }))
            .then(response => ({ code: ResultCode.success, response }))
            .catch((error: RequestError) => {
                let code = ResultCode.requestError;
                if (error.response) {
                    if (error.response.status === 403) {
                        code = ResultCode.accessDenied;
                        this.alertService.showAlert({
                            type: "danger",
                            title: "Forbidden",
                            message: "You do not have authorization to access the requested data."
                        });
                    }
                }
                else {
                    if (error.code === RequestErrorCode.networkUnavailable ||
                        error.code === RequestErrorCode.serviceUnavailable ||
                        error.code === RequestErrorCode.timeout) {
                            code = ResultCode.networkError;
                            this.alertService.showAlert({
                                type: "danger",
                                title: "Network",
                                message: "You are currently not connected to the internet."
                            });
                        }
                }

                return { code, error };
            });
    }

    private addQueryParameters(url: string, data: any): string {
        const values: string[] = [];
        
        for (const key in data) {
            if (data[key]) {
                values.push(encodeURIComponent(key) + "=" + encodeURIComponent(data[key]));
            }
        }

        if (!values.length) {
            return url;
        }

        return url + "?" + values.join("&");
    }
}