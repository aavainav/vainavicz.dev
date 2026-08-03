import { createService, Singleton } from "@shrub/core";

export const ICacheService = createService<ICacheService>("workbench-cache-service");

/** Defines the cache service that handles caching data in memory. */
export interface ICacheService {
    /** Retrieves a cached item by its key. */
    get<T>(key: string): T;
    /** Stores an item in the cache with an optional duration. Default the duration to 5 minutes. */
    set<T>(key: string, value: T, duration?: number): void;
    /** Removes an item from the cache by its key. */
    remove(key: string): void;
    /** Attempts to retrieve a cached item by its key. Returns undefined if not found. */
    tryGet<T>(key: string): T | undefined;
    /** Clears all items from the cache. */
    clear(): void;
}

export interface ICacheItem<T> {
    value: T;
    expiration: number;
}

@Singleton
export class CacheService implements ICacheService {
    private readonly cache: Map<string, ICacheItem<any>> = new Map<string, ICacheItem<any>>();

    get<T>(key: string): T {
        const item = this.cache.get(key);

        if (!item) {
            throw new Error(`Cache item with key "${key}" not found.`);
        }

        if (item.expiration < Date.now()) {
            this.cache.delete(key);
            throw new Error(`Cache item with key "${key}" has expired.`);
        }
        
        return item.value;
    }

    set<T>(key: string, value: T, duration?: number): void {
        const expiration = Date.now() + (duration ?? 5 * 60 * 1000);
        this.cache.set(key, { value, expiration });
    }

    remove(key: string): void {
        this.cache.delete(key);
    }

    tryGet<T>(key: string): T | undefined {
        const item = this.cache.get(key);

        if (!item) {
            return undefined;
        }

        if (item.expiration < Date.now()) {
            this.cache.delete(key);
            return undefined;
        }

        return item.value;
    }

    clear(): void {
        this.cache.clear();
    }
}