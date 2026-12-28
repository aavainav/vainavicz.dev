/** The address of a module's page; the route that draws it is in module.ts. */
export function toModulePath(name: string): string {
    return `/module/${name}`;
}
