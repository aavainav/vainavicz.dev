import React from "react";
import { CNavTab, CNavTabsContext } from "@common/ui/dist/components/nav-tab";
import { PageCollection } from "../../models/page-collection";
import { PageModel } from "../../models/page";
import FPage from "../page/page";

interface IPageCollectionGroup {
    /** The collection of a certain page type, e.g. If the page is the front page, then the page collection would be a list of front pages. */
    readonly pageCollection: PageCollection;
    /** Invoked when a page's delete button is clicked; index is local to this group's own collection. The caller decides whether/how to confirm before removing it. */
    onDeletePage?: (index: number) => void;
    readonly children: (page: PageModel, index: number) => React.ReactNode;
}

interface IFPageCollectionProps {
    /** The page collections to render as one continuous tab strip, in display order. */
    readonly groups: ReadonlyArray<IPageCollectionGroup>;
}

interface IPageEntry {
    readonly group: IPageCollectionGroup;
    readonly page: PageModel;
    readonly pageIndex: number;
}

export default function FPageCollection({ groups }: IFPageCollectionProps): React.JSX.Element {
    const entries: Array<IPageEntry> = groups.flatMap((group) =>
        group.pageCollection.pages.map((page, pageIndex) => ({ group, page, pageIndex }))
    );

    const [activeId, setActiveId] = React.useState<string | undefined>(entries[0]?.page.id);

    const activeEntry = entries.find((entry) => entry.page.id === activeId) ?? entries[0];

    return (
        <div className="page-collection">
            <CNavTabsContext.Provider value={{ activeTab: activeEntry?.page.id ?? "", setActiveTab: setActiveId }}>
                <ul className="nav nav-tabs">
                    {entries.map((entry, index) => (
                        <CNavTab.Tab key={entry.page.id} id={entry.page.id ?? ""} title={`Page ${index + 1}`} />
                    ))}
                </ul>
                <div className="tab-content">
                    {entries.map((entry) => (
                        <CNavTab.Pane key={entry.page.id} id={entry.page.id ?? ""}>
                            <FPage onDeletePage={() => entry.group.onDeletePage?.(entry.pageIndex)}>
                                {entry.group.children(entry.page, entry.pageIndex)}
                            </FPage>
                        </CNavTab.Pane>
                    ))}
                </div>
            </CNavTabsContext.Provider>
        </div>
    );
}
