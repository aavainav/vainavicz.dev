import React from "react";
import { CNavTab, CNavTabsContext } from "@common/ui/dist/components/nav-tab";
import { FormModel } from "../../models/form";
import { PageCollection } from "../../models/page-collection";
import { PageDefinition } from "../../models/page-definition";
import { PageModel } from "../../models/page";
import FPage from "../page/page";

interface IPageCollectionGroup {
    /** The page definition identifying a certain page type, e.g. the front page; its pages are looked up on the form directly. */
    readonly pageDefinition: PageDefinition;
    readonly children: (page: PageModel, index: number) => React.ReactNode;
}

interface IFPageCollectionProps<TForm extends FormModel> {
    readonly form: TForm;
    /** Invoked with the updated form whenever a page is added or deleted. */
    onChange?: (form: TForm) => void;
    /** The page collections to render as one continuous tab strip, in display order. */
    readonly groups: ReadonlyArray<IPageCollectionGroup>;
}

interface IPageEntry {
    readonly group: IPageCollectionGroup;
    readonly page: PageModel;
    readonly pageIndex: number;
}

export default function FPageCollection<TForm extends FormModel>({ form, onChange, groups }: IFPageCollectionProps<TForm>): React.JSX.Element {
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
                                onAddPage={async () => {
                                    const page = await entry.group.pageDefinition.createPage(form).initialize();
                                    onChange?.(form.addPage(page, entry.group.pageDefinition));
                                }}
                                onDeletePage={() => onChange?.(form.removePage(entry.pageIndex, entry.group.pageDefinition))}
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
