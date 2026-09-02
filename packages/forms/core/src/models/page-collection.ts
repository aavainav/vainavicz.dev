import { PageModel } from "./page";

/** Defines the model of a page collection. */
export interface IPageCollection {
    readonly pages: ReadonlyArray<PageModel>;

    add(page: PageModel): PageCollection;
    findPageByIndex(index: number): PageModel;
    /** Returns the page with the given id, or undefined if it is no longer in the collection. */
    findPageById<TPage extends PageModel>(pageId: string): TPage | undefined;
    /** Returns the index of the page with the given id, or -1 if it is no longer in the collection. */
    indexOfPage(pageId: string): number;
    getPages<TPage extends PageModel>(): Array<TPage>;
    getFirstPage<TPage extends PageModel>(): TPage;
    remove(index: number): PageCollection;
    replace(index: number, page: PageModel): PageCollection;
    clear(): PageCollection;
}

/** Represents an immutable collection of `PageModel` objects with array-like behavior. */
export class PageCollection implements Iterable<PageModel>, IPageCollection {
    readonly pages: ReadonlyArray<PageModel>;

    constructor(pages: ReadonlyArray<PageModel> = []) {
        this.pages = pages;
    }

    public add(page: PageModel): PageCollection {
        return new PageCollection([...this.pages, page]);
    }

    public findPageByIndex(index: number): PageModel {
        const page = this.pages[index];
        if (!page) {
            throw new Error(`Page at index ${index} not found in the collection.`);
        }

        return page;
    }

    public findPageById<TPage extends PageModel>(pageId: string): TPage | undefined {
        return this.pages.find(page => page.id === pageId) as TPage | undefined;
    }

    public indexOfPage(pageId: string): number {
        return this.pages.findIndex(page => page.id === pageId);
    }

    public getPages<TPage extends PageModel>(): TPage[] {
        return this.pages as TPage[];
    }

    public getFirstPage<TPage extends PageModel>(): TPage {
        const page = <TPage>this.pages[0];
        if (!page) {
            throw new Error("A page must exist in the collection to retrieve the first page.");
        }

        return page;
    }

    public remove(index: number): PageCollection {
        return new PageCollection(this.pages.filter((_, i) => i !== index));
    }

    public replace(index: number, page: PageModel): PageCollection {
        if (index < 0 || index >= this.pages.length) {
            throw new Error(`Page at index ${index} not found in the collection.`);
        }

        return new PageCollection(this.pages.map((existing, i) => (i === index ? page : existing)));
    }

    public clear(): PageCollection {
        return new PageCollection([]);
    }

    [Symbol.iterator](): Iterator<PageModel> {
        return this.pages[Symbol.iterator]();
    }
}
