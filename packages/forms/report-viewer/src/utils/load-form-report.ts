import { IFormCatalogService } from "@forms/catalog";
import { IReportViewerData } from "@forms/core";

import { IInitialForm } from "../components/report-viewer";
import { IFormDataContext, IReportViewerService } from "../services";

/** Identifies a specific catalog form to load, for hosts that are already bound to one form rather than resolving it from the loaded data. */
export interface IFormReportIdentity {
    readonly name?: string;
    readonly version?: string;
}

/**
 * Loads the catalog form matching `identity` (or, when omitted, the given data's `name`/`version`) and populates it with that data.
 */
export async function loadForm(
    formCatalogService: IFormCatalogService,
    data: IReportViewerData | undefined,
    identity?: IFormReportIdentity
): Promise<IInitialForm | undefined> {
    const name = identity?.name ?? data?.name;
    if (!name) {
        return undefined;
    }

    const catalogItem = await formCatalogService.get(name, identity?.version ?? data?.version);
    const Component = await catalogItem.component();
    const formFactory = new catalogItem.formFactory();
    let form = await formFactory.createForm().initialize();

    if (data && catalogItem.populate) {
        form = await catalogItem.populate(form, data);
    }

    return { form, formFactory, Component };
}

/**
 * Resolves the report data for the given context, loads the matching catalog form, and populates it with that data.
 * When `identity` is omitted, the catalog form is resolved from the loaded data's `name`/`version` instead.
 */
export async function loadFormReport(
    reportViewerService: IReportViewerService,
    formCatalogService: IFormCatalogService,
    context: IFormDataContext,
    identity?: IFormReportIdentity
): Promise<IInitialForm | undefined> {
    const data = await reportViewerService.getData(context);
    return loadForm(formCatalogService, data, identity);
}
