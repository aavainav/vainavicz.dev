import { PageCollection, PageModel } from "@forms/core";

export function replacePage(collection: PageCollection, index: number, page: PageModel): PageCollection {
    return new PageCollection(collection.pages.map((existing, i) => (i === index ? page : existing)));
}
