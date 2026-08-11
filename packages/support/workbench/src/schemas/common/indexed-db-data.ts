import * as zod from "zod";

export type IndexedDbData = zod.infer<typeof indexedDbDataSchema>;

export const formPackageStoreSchema = zod.object({
    agencyOri: zod.string(),
    created: zod.string(),
    inboxName: zod.string(),
    lastUpdated: zod.string(),
    serializedData: zod.string(),
    status: zod.number(),
    uniqueIdentifier: zod.string(),
    version: zod.number()
});

export const formSyncMetaStoreSchema = zod.object({
    authorId: zod.number(),
    formUniqueIdentifier: zod.string(),
    lastError: zod.string(),
    workflowAction: zod.string()
});

export const oldFormDataStoreSchema = zod.object({
    agencyOri: zod.string(),
    created: zod.string(),
    inboxName: zod.string(),
    lastUpdated: zod.string(),
    serializedData: zod.string(),
    status: zod.number(),
    uniqueIdentifier: zod.string(),
    version: zod.number()
});

/** Defines the schema for the indexed db data object. */
export const indexedDbDataSchema = zod.object({
    formPackageStore: zod.array(formPackageStoreSchema),
    // This field needs to be capitalized, it is that way in the ethos system.
    FormSyncMetaStore: zod.array(formSyncMetaStoreSchema),
    oldFormDataStore: zod.array(oldFormDataStoreSchema)
});