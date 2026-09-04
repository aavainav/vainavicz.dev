import { IModule, IModuleConfigurator } from "@shrub/core";
import { IReportViewerData } from "@forms/core";
import { IFormDataContext, IReportViewerConfiguration, ReportViewerModule } from "@forms/report-viewer";
import { IModuleBootstrapper } from "@forms/workbench";

import { mockCitations } from "./mock-citation-data";
import { mockPublicContactOrWarningRecords } from "./mock-public-contact-or-warning-data";

/** The route the public contact/warning form is registered under. */
const publicContactOrWarningPath = "sc/432";

/** The identity the public contact/warning form is registered with in the form catalog. */
const publicContactOrWarningIdentity = {
    name: "SC Form 432 - Public Contact / Warning",
    version: "1.0"
};

/** The identity the s438 citation form is registered with in the form catalog. */
const s438Identity = {
    name: "S438 Citation Form",
    version: "1.0"
};

/**
 * Demonstrates how a host app both supplies report data to the report viewer and persists it back again.
 *
 * The provider maps whatever raw data the host has into the contract the target form publishes - here, one of
 * the fixtures in mock-public-contact-or-warning-data.ts or mock-citation-data.ts - and the sink takes what the
 * form gives back. The sink stores to sessionStorage and the provider prefers a stored record over the fixture,
 * so the whole round trip can be seen without a server: load, edit, save, reload.
 *
 * Switch scenarios with `?record=full` or `?record=minimal`. Clear a saved record with `?record=full&reset=1`.
 */
export class ExampleDataModule implements IModule {
    readonly name = "example-data";
    readonly dependencies = [ReportViewerModule];

    async configure({ config }: IModuleConfigurator): Promise<void> {
        const reportViewer = config.get<IReportViewerConfiguration>(IReportViewerConfiguration);

        reportViewer.registerDataProvider({
            getData: async context => {
                if (context.searchParams.has("reset")) {
                    sessionStorage.removeItem(getStorageKey());
                }

                return getSavedData() ?? getFixtureData(context);
            }
        });

        reportViewer.registerDataSink({
            saveData: async data => sessionStorage.setItem(getStorageKey(), JSON.stringify(data))
        });
    }
}

/**
 * Returns the fixture for the form being rendered, keyed off the location rather than the data context: a
 * context carries only the matched route's params and query string, and both form routes are static paths with
 * neither. A host fetching from a real source already knows which record it is asking for.
 */
function getFixtureData(context: IFormDataContext): IReportViewerData {
    const scenario = context.searchParams.get("record") ?? context.searchParams.get("citation") ?? "full";

    // each fixture is the target form's own contract, which carries no identity of its own, so the host stamps
    // the one it is asking for - the same identity saveForm stamps a saved record with.
    if (!getIsPublicContactOrWarning()) {
        return {
            ...(mockCitations[scenario] ?? mockCitations.full),
            ...s438Identity,
            status: "draft",
            type: "citation"
        };
    }

    return {
        ...(mockPublicContactOrWarningRecords[scenario] ?? mockPublicContactOrWarningRecords.full),
        ...publicContactOrWarningIdentity,
        status: "draft",
        type: "none"
    };
}

function getIsPublicContactOrWarning(): boolean {
    return window.location.pathname.includes(publicContactOrWarningPath);
}

/** Returns the record last saved for the form being rendered, or undefined when nothing has been saved for it. */
function getSavedData(): IReportViewerData | undefined {
    const saved = sessionStorage.getItem(getStorageKey());
    return saved ? JSON.parse(saved) as IReportViewerData : undefined;
}

/** Keyed by route so a record saved for one form is never read back into another. */
function getStorageKey(): string {
    return `example-data:${window.location.pathname}`;
}

export const bootstrapper: IModuleBootstrapper = () => () => Promise.resolve(ExampleDataModule);
