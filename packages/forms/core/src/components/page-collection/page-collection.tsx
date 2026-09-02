import React from "react";
import { CNavTab, CNavTabsContext } from "@common/ui/dist/components/nav-tab";
import { FormModel } from "../../models/form";
import { PageCollection } from "../../models/page-collection";
import { PageDefinition } from "../../models/page-definition";
import { PageModel } from "../../models/page";

import { FPage } from "../page/page";

interface IPageCollectionGroup {
    /** The page definition identifying a certain page type, e.g. the front page; its pages are looked up on the form directly. */
    readonly pageDefinition: PageDefinition;
    readonly children: (page: PageModel, index: number) => React.ReactNode;
}

interface IFPageCollectionProps<TForm extends FormModel> {
    /** The form model. */
    readonly form: TForm;
    /** The page collections to render as one continuous tab strip, in display order. */
    readonly groups: ReadonlyArray<IPageCollectionGroup>;
    /** When true, the add/delete page affordances are not offered. */
    readonly isReadOnly?: boolean;

    /** Invoked with the updated form whenever a page is added or deleted. */
    onChange?: (form: TForm) => void;
    /** Invoked to confirm deleting a page before it is removed; if omitted, the page is removed without confirmation. */
    confirmDeletePage?: (page: PageModel) => Promise<boolean>;
}

interface IPageEntry {
    readonly group: IPageCollectionGroup;
    readonly page: PageModel;
    readonly pageIndex: number;
}

/** A page collection is a group of related pages rendered together as a single continuous tab strip. Pages are numbered by position across all `groups` combined, not per group — e.g. adding a second front page numbers it "Page 2", even though front pages are their own group. */
export default function FPageCollection<TForm extends FormModel>({ form, groups, isReadOnly, onChange, confirmDeletePage }: IFPageCollectionProps<TForm>): React.JSX.Element {
    const entries: Array<IPageEntry> = groups.flatMap((group) => {
        const pageCollection = form.get<PageCollection>(group.pageDefinition);
        return pageCollection.pages.map((page, pageIndex) => ({ group, page, pageIndex }));
    });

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
                            <FPage
                                formType={form.type}
                                onAddPage={isReadOnly ? undefined : async () => {
                                    const page = await entry.group.pageDefinition.createPage(form).initialize();
                                    onChange?.(form.addPage(page, entry.group.pageDefinition));
                                }}
                                onDeletePage={isReadOnly ? undefined : async () => {
                                    if (confirmDeletePage && !(await confirmDeletePage(entry.page))) {
                                        return;
                                    }

                                    onChange?.(form.removePage(entry.pageIndex, entry.group.pageDefinition));
                                }}
                            >
                                {entry.group.children(entry.page, entry.pageIndex)}
                            </FPage>
                        </CNavTab.Pane>
                    ))}
                </div>
            </CNavTabsContext.Provider>
        </div>
    );
}
