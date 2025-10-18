import { PageModel } from "./page";

type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IPageCollection {
    readonly pages: PageModel[];

    add(page: PageModel): void;
    remove(page: PageModel): void;
    clear(): void;
}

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

    // Special method to make the class iterable.
    [Symbol.iterator](): Iterator<PageModel> {
        return this.pages[Symbol.iterator]();
    }
}