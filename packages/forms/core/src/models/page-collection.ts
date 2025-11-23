import { PageModel } from "./page";

type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IPageCollection {
    readonly pages: PageModel[];

    getPages<TPage extends PageModel>(): TPage[];
    getFirstPage<TPage extends PageModel>(): TPage;
    add(page: PageModel): void;
    findPageByIndex(index: number): PageModel;
    remove(page: PageModel): void;
    clear(): void;
}

/**
 * Represents a collection of `PageModel` objects with array-like behavior.
 * This class implements the `Iterable` interface, allowing iteration over its pages,
 * and provides methods to manage the collection, such as adding, removing, and clearing pages.
 *
 * @implements {Iterable<PageModel>}
 * @implements {IPageCollection}
 */
export class PageCollection implements Iterable<PageModel>, IPageCollection {
    readonly pages: PageModel[] = [];

    /**
     * Retrieves the collection of pages cast to the specified type.
     *
     * @typeParam TPage - The type to which the pages should be cast. This type must extend `PageModel`.
     * @returns An array of pages cast to the specified type `TPage`.
     */
    public getPages<TPage extends PageModel>(): TPage[] {
        return this.pages as TPage[];
    }

    /**
     * Retrieves the first page from the collection and casts it to the specified type.
     *
     * @typeParam TValue - The type to which the first page should be cast. It must extend `PageModel`.
     * @returns The first page in the collection, cast to the specified type `TValue`.
     * @throws Will throw an error if the `pages` array is empty or if the cast is invalid.
     */
    public getFirstPage<TPage extends PageModel>(): TPage {
        const page = <TPage>this.pages[0];
        if (!page) {
            throw new Error("A page must exist in the collection to retrieve the first page.");
        }

        return page;
    }

    /** 
     * Adds a new page to the collection.
     *
     * @param page - The page model to be added to the collection.
     */
    public add(page: PageModel): void {
        this.pages.push(page);
    }

    /**
     * Finds a page in the collection by its index.
     *
     * @param index - The index of the page to find.
     * @returns The page model corresponding to the given index.
     * @throws {Error} If no page with the specified index is found in the collection.
     */
    public findPageByIndex(index: number): PageModel {
        const page = this.pages[index];
        if (!page) {
            throw new Error(`Page at index ${index} not found in the collection.`);
        }

        return page;
    }

    /**
     * Removes the specified page from the collection.
     *
     * @param page - The page to be removed from the collection.
     *               If the page does not exist in the collection, no action is taken.
     */
    public remove(page: PageModel): void {
        (this.pages as Mutable<PageModel[]>).splice(this.pages.indexOf(page), 1);
    }

    /**
     * Clears all pages from the collection by resetting the pages array to an empty array.
     */
    public clear(): void {
        (this.pages as Mutable<PageModel[]>) = [];
    }

    // Implement the Iterable interface
    [Symbol.iterator](): Iterator<PageModel> {
        return this.pages[Symbol.iterator]();
    }
}