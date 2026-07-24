export * from "./module";

export * from "./client";
export * from "./request-client";
export * from "./request-client-class";

import { createRequestClient } from "./request-client";
// TODO: This is a temporary solution to provide a default request client until we have a better way to manage the request client in the workbench.
const client = createRequestClient();

export default client;