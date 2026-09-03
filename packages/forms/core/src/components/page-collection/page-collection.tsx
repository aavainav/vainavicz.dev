import React from "react";
import { CNavTab, CNavTabsContext } from "@common/ui/dist/components/nav-tab";

import { IFormController, IPageBinding } from "../../controllers/form-controller";

import { useForm } from "../../hooks/use-form";

import { PageCollection } from "../../models/page-collection";
import { PageDefinition } from "../../models/page-definition";
import { PageModel } from "../../models/page";

import { FPage } from "../page/page";
import { getStatusWatermark } from "../watermark/watermark-status";

interface IPageCollectionGroup<TPage extends PageModel = PageModel> {
    /** The page definition identifying a certain page type, e.g. the front page; its pages are looked up on the form directly. */
    readonly pageDefinition: PageDefinition<TPage>;
    /** Renders the page for the given binding, which is scoped to that one page instance. */
    readonly children: (binding: IPageBinding<TPage>) => React.ReactNode;
}

interface IFPageCollectionProps {
    /** The controller owning the form these pages belong to. */
    readonly controller: IFormController;
    /** The page collections to render as one continuous tab strip, in display order. */
    readonly groups: ReadonlyArray<IPageCollectionGroup<any>>;
    /** When true, the add/delete page affordances are not offered. */
    readonly isReadOnly?: boolean;
    /** The content stamped diagonally across every page in the collection, overriding the watermark the form's status would otherwise carry. */
    readonly watermark?: React.ReactNode;
}

interface IPageEntry {
    readonly group: IPageCollectionGroup<any>;
    readonly page: PageModel;
    readonly binding: IPageBinding<any>;
}

/** A page collection is a group of related pages rendered together as a single continuous tab strip. Pages are numbered by position across all `groups` combined, not per group — e.g. adding a second front page numbers it "Page 2", even though front pages are their own group. */
export default function FPageCollection({ controller, groups, isReadOnly, watermark }: IFPageCollectionProps): React.JSX.Element {
    const form = useForm(controller);

    // a read-only form is a record of something already settled, so its status is stamped across it; an editable form is
    // still being written and carries none. an explicitly supplied watermark wins over the status-derived one.
    const pageWatermark = watermark ?? (isReadOnly ? getStatusWatermark(form.status) : undefined);

    const entries: Array<IPageEntry> = groups.flatMap((group) => {
        const pageCollection = form.get<PageCollection>(group.pageDefinition);
        return pageCollection.pages.map((page) => ({
            group,
            page,
            binding: controller.getPageBinding(group.pageDefinition, page.id!)
        }));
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
                                watermark={pageWatermark}
                                onAddPage={isReadOnly ? undefined : () => controller.addPage(entry.group.pageDefinition)}
                                // the controller asks its confirm-delete policy, so the confirmation cannot be skipped by a host that forgets to supply one
                                onDeletePage={isReadOnly ? undefined : () => controller.removePage(entry.group.pageDefinition, entry.page.id!)}
                            >
                                {entry.group.children(entry.binding)}
                            </FPage>
                        </CNavTab.Pane>
                    ))}
                </div>
            </CNavTabsContext.Provider>
        </div>
    );
}
