import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";

export const IStorageService = createService<IStorageService>("workbench-storage-service");

/** Where a value is kept: `local` keeps it between visits, `session` until the tab closes. */
export type StorageLocation = "local" | "session";

/** Defines the service that keeps small values in the browser's local or session storage, as JSON. Storage the browser has switched off reads as empty and ignores writes. */
export interface IStorageService {
    /** Gets the value kept under the key, or `undefined` when there is none or it doesn't pass the schema. */
    get: <T>(location: StorageLocation, key: string, schema: zod.ZodType<T>) => T | undefined;
    /** Removes the value kept under the key. */
    remove: (location: StorageLocation, key: string) => void;
    /** Keeps the value under the key, as JSON. */
    set: (location: StorageLocation, key: string, value: unknown) => void;
}

/** Keeps values in local or session storage as JSON, checking each read against its schema; storage that is switched off or full never throws. */
@Singleton
export class StorageService implements IStorageService {
    get<T>(location: StorageLocation, key: string, schema: zod.ZodType<T>): T | undefined {
        try {
            const value = this.getStorage(location).getItem(key);
            if (value === null) {
                return undefined;
            }

            const result = schema.safeParse(JSON.parse(value));
            return result.success ? result.data : undefined;
        } catch {
            // storage switched off, or a value that isn't JSON: as good as nothing kept
            return undefined;
        }
    }

    remove(location: StorageLocation, key: string): void {
        try {
            this.getStorage(location).removeItem(key);
        } catch {
            // storage switched off: there is nothing to remove
        }
    }

    set(location: StorageLocation, key: string, value: unknown): void {
        try {
            this.getStorage(location).setItem(key, JSON.stringify(value));
        } catch {
            // storage switched off or full: the value lasts only as long as whatever holds it
        }
    }

    /** Called inside each try, since even reading `localStorage` throws where storage is switched off. */
    private getStorage(location: StorageLocation): Storage {
        return location === "local" ? localStorage : sessionStorage;
    }
}
