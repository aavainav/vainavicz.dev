import React from "react";
import { useService } from "@common/react";
import { IFormCatalogItem, IFormCatalogService } from "@forms/catalog";
import { FAsyncLoader, FListGroup, FListGroupItem } from "@forms/core";
import { INavigationService } from "@forms/report-viewer";

/**
 * The route each form is reachable at, joined to the catalog by the name the form registered itself under - the same
 * names the loaders and the example data module already pin as a catalog identity.
 *
 * The route is the one thing an IFormCatalogItem does not carry, so it is the only thing listed here; a form's title,
 * description and version are read from the catalog so there is nothing to keep in sync when a form changes.
 */
const formRoutes: ReadonlyArray<{ readonly name: string; readonly path: string }> = [
    { name: "OKC Parking Violation", path: "/ok/parking" },
    { name: "OKC Traffic Citation", path: "/ok/traffic" },
    { name: "SC Form 432 - Public Contact / Warning", path: "/sc/432" },
    { name: "S438 Citation Form", path: "/sc/s438" },
    { name: "SC TR-310 - Traffic Collision Report", path: "/sc/tr310" }
];

/** The sandbox demos. These are not catalog forms, so unlike the forms above they carry their own title and description. */
const demoRoutes: ReadonlyArray<{ readonly description: string; readonly path: string; readonly title: string }> = [
    {
        description: "Drag mock person and vehicle records onto the public contact/warning form's dropzones.",
        path: "/demo/dropzone",
        title: "Dropzone"
    },
    {
        description: "The watermark each form status stamps across a page, and that a form carries one only while it renders read-only.",
        path: "/demo/watermark",
        title: "Watermark"
    }
];

interface IHomeLinkProps {
    readonly description: string;
    /** The route to navigate to. A form registered with the catalog but missing from `formRoutes` has none, and lists as unreachable. */
    readonly path?: string;
    readonly title: string;
    readonly version?: string;
}

/**
 * Joins the catalog to the routes above, listing the routed forms in the order `formRoutes` gives them and then any
 * catalog form no route was mapped for. An unmapped form is listed rather than dropped so that registering a form's
 * bootstrapper without adding its route shows up here as a visible gap instead of silently missing a row.
 */
function getFormLinks(catalogItems: Map<string, IFormCatalogItem>): Array<IHomeLinkProps> {
    const routedNames = new Set(formRoutes.map(route => route.name));
    const links: Array<IHomeLinkProps> = [];

    for (const { name, path } of formRoutes) {
        const catalogItem = catalogItems.get(name);

        if (catalogItem) {
            links.push({ description: catalogItem.description, path, title: catalogItem.name, version: catalogItem.version });
        }
    }

    for (const catalogItem of catalogItems.values()) {
        if (!routedNames.has(catalogItem.name)) {
            links.push({ description: catalogItem.description, title: catalogItem.name, version: catalogItem.version });
        }
    }

    return links;
}

/**
 * One row in a list. The href makes it a real anchor, so the url shows on hover, while a plain click is handled by the
 * navigation service to route without reloading the app. A modified click is left to the browser, so ctrl/cmd/shift
 * still open the route in a new tab or window the way they would on any other link.
 */
function HomeLink({ description, path, title, version }: IHomeLinkProps): React.JSX.Element {
    const navigationService = useService<INavigationService>(INavigationService);

    const handleClick = (event: React.MouseEvent<HTMLElement>): void => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
            return;
        }

        event.preventDefault();
        navigationService.navigateTo(path!);
    };

    return (
        <FListGroupItem disabled={!path} href={path} onClick={path ? handleClick : undefined}>
            <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold">
                    {title}
                    {version && <span className="badge text-bg-light fw-normal ms-2">v{version}</span>}
                </span>
                <span className="text-muted small font-monospace">{path ?? "no route registered"}</span>
            </div>
            <div className="text-muted small">{description}</div>
        </FListGroupItem>
    );
}

/** The sandbox front door: every form registered with the catalog, and the demos, as links into their routes. */
export default function HomePage(): React.JSX.Element {
    const formCatalogService = useService<IFormCatalogService>(IFormCatalogService);

    return (
        <div className="container py-4" style={{ maxWidth: 900 }}>
            <h4 className="mb-1">Forms Sandbox</h4>
            <p className="text-muted">Pick a form to load it with its mock data, or a demo to exercise a piece of the report viewer.</p>

            <h6 className="text-uppercase text-muted mt-4 mb-2">Forms</h6>
            <FAsyncLoader<Map<string, IFormCatalogItem>> op={() => formCatalogService.getLatestVersions()}>
                {(catalogItems) => (
                    <FListGroup>
                        {getFormLinks(catalogItems).map(link => <HomeLink key={link.title} {...link} />)}
                    </FListGroup>
                )}
            </FAsyncLoader>

            <h6 className="text-uppercase text-muted mt-4 mb-2">Demos</h6>
            <FListGroup>
                {demoRoutes.map(demo => (
                    <HomeLink key={demo.path} description={demo.description} path={demo.path} title={demo.title} />
                ))}
            </FListGroup>
        </div>
    );
}
