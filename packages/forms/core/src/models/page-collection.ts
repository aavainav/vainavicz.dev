import { PageModel } from "./page";

export interface IPageCollection {
    readonly pages: ReadonlyArray<PageModel>;

    getPages<TPage extends PageModel>(): TPage[];
    getFirstPage<TPage extends PageModel>(): TPage;
    add(page: PageModel): PageCollection;
    findPageByIndex(index: number): PageModel;
    remove(index: number): PageCollection;
    clear(): PageCollection;
}

/** Represents an immutable collection of `PageModel` objects with array-like behavior. */
export class PageCollection implements Iterable<PageModel>, IPageCollection {
    readonly pages: ReadonlyArray<PageModel>;

    constructor(pages: ReadonlyArray<PageModel> = []) {
        this.pages = pages;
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

    public remove(index: number): PageCollection {
        return new PageCollection(this.pages.filter((_, i) => i !== index));
    }

    public clear(): PageCollection {
        return new PageCollection([]);
    }

    [Symbol.iterator](): Iterator<PageModel> {
        return this.pages[Symbol.iterator]();
    }
}
