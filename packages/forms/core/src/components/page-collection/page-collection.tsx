import React from "react";
import { PageCollection } from "../../models/page-collection";
import { PageModel } from "../../models/page";
import FPage from "../page/page";

interface IFPageCollectionProps {
    readonly pageCollection: PageCollection;
    /** Invoked when a page's delete button is clicked; the caller decides whether/how to confirm before removing it. */
    onDeletePage?: (index: number) => void;
    readonly children?: (page: PageModel, index: number) => React.ReactNode;
}

export default function FPageCollection({ pageCollection, onDeletePage, children }: IFPageCollectionProps): React.JSX.Element {
    return (
        <div className="page-collection">
            {pageCollection.pages.map((page, index) => (
                <FPage key={page.id} onDeletePage={() => onDeletePage?.(index)}>
                    {children?.(page, index)}
                </FPage>
            ))}
        </div>
    );
}
