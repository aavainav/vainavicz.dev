/** The address of an app's page; the route that draws it is in module.ts. */
export function toAppPath(id: string): string {
    return `/app/${id}`;
}
