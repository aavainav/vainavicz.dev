import { PageModel } from "./page";

type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IPageCollection {
    readonly pages: PageModel[];

    add(page: PageModel): void;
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

    add(page: PageModel): void {
        this.pages.push(page);
    }

    remove(page: PageModel): void {
        (this.pages as Mutable<PageModel[]>).splice(this.pages.indexOf(page), 1);
    }

    clear(): void {
        (this.pages as Mutable<PageModel[]>) = [];
    }

    // Implement the Iterable interface
    [Symbol.iterator](): Iterator<PageModel> {
        return this.pages[Symbol.iterator]();
    }

    get length(): number {
        return this.pages.length;
    }

    at(index: number): PageModel | undefined {
        return this.pages.at(index);
    }
}