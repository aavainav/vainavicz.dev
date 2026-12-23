import React from "react";
import { useService } from "@common/react";

import { ICatalogEntry, IServiceGraphService } from "../services";

/** Defines the graph's props. */
export interface IServicesGraphProps {
    /** The services to draw, as the catalog lists them. */
    readonly entries: ReadonlyArray<ICatalogEntry>;
}

/** Defines a line from a service to one it takes. */
interface ILink {
    /** The service that takes the other. */
    readonly from: INode;
    /** The service taken. */
    readonly to: INode;
}

/** Defines a service as drawn: its dot, with its name beside it. */
interface INode {
    /** The service. */
    readonly entry: ICatalogEntry;
    /** Where its dot is across the graph. */
    readonly x: number;
    /** Where its dot is down the graph. */
    readonly y: number;
}

/** How wide a character of a name is drawn: JetBrains Mono at 11px (_services-graph.scss) is 0.6em a character. */
const charWidth = 6.6;

/** The room from the end of a column's longest name to the next column's dots. */
const columnGap = 240;

/** How far a name starts past its dot, and how far a line stops past a name. */
const nameGap = 12;
const endGap = 8;

/** Where the first column's dots sit across, which is also the room left past the last column's names. */
const left = 40;

/** Where the headings sit down, where the first row sits under them, and the room between rows. */
const headingY = 24;
const top = 52;
const rowGap = 24;

/** How wide a service's name is drawn. */
function toNameWidth(key: string): number {
    return key.length * charWidth;
}

/** How wide a column's longest name is drawn. */
function toWidest(column: ReadonlyArray<ICatalogEntry>): number {
    return Math.max(0, ...column.map(entry => toNameWidth(entry.key)));
}

/** Where each column's dots sit across: the first at `left`, each other past the longest name of the one before. */
function toColumnXs(columns: ReadonlyArray<ReadonlyArray<ICatalogEntry>>): number[] {
    return columns.map((_, at) => Math.round(left + columns.slice(0, at).reduce((x, column) => x + nameGap + toWidest(column) + columnGap, 0)));
}

/** Where a line to a service stops: just past the end of its name. */
function toEnd(node: INode): number {
    return Math.round(node.x + nameGap + toNameWidth(node.entry.key) + endGap);
}

/** A line's path: out of the dot of the service that takes, curving to the end of the name of the one taken. */
function toPath({ from, to }: ILink): string {
    const end = toEnd(to);
    const middle = (from.x + end) / 2;
    return `M${from.x} ${from.y} C${middle} ${from.y} ${middle} ${to.y} ${end} ${to.y}`;
}

/** A column's heading: its level, and for the first, what that means. */
function toHeading(level: number): string {
    return level === 0 ? "Level 0 · depends on nothing" : `Level ${level}`;
}

/** A dot's classes: hollow for a service shrub hasn't created. */
function toDotClass(isCreated: boolean): string {
    return isCreated ? "services-graph__dot" : "services-graph__dot services-graph__dot--uncreated";
}

/** A name's classes: muted for a service shrub hasn't created. */
function toNameClass(isCreated: boolean): string {
    return isCreated ? "services-graph__name" : "services-graph__name services-graph__name--uncreated";
}

/** The panel's Services tab as a graph: a column per level, from the services that take nothing to those furthest from them, each service a dot (filled in the purple once created, hollow until then) and its name, and a dashed line from each to the end of the name of each it takes. Drawn at its own size; the panel scrolls round it. */
export default function ServicesGraph({ entries }: IServicesGraphProps): React.JSX.Element {
    const graphService = useService<IServiceGraphService>(IServiceGraphService);
    const columns = graphService.layOut(entries);
    const xs = toColumnXs(columns);
    const nodes: INode[] = columns.flatMap((column, at) => column.map((entry, row) => ({ entry, x: xs[at], y: top + row * rowGap })));
    const places = new Map(nodes.map(node => [node.entry.key, node]));
    const links: ILink[] = nodes.flatMap(node => node.entry.dependencies.flatMap(key => {
        const to = places.get(key);
        return to === undefined ? [] : [{ from: node, to }];
    }));
    const taken = nodes.filter(node => links.some(link => link.to === node));
    const width = (xs[xs.length - 1] ?? left) + nameGap + Math.ceil(toWidest(columns[columns.length - 1] ?? [])) + left;
    const height = top + Math.max(1, ...columns.map(column => column.length)) * rowGap;

    return (
        <svg id="workbench-panel__graph" className="services-graph" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="The services in columns, by what they depend on">
            {xs.map((x, level) => <text key={level} className="services-graph__heading" x={x - 4} y={headingY}>{toHeading(level)}</text>)}
            <g id="workbench-panel__links">
                {links.map(link => <path key={`${link.from.entry.key} ${link.to.entry.key}`} className="services-graph__link" d={toPath(link)} />)}
                {taken.map(node => <circle key={node.entry.key} className="services-graph__end" cx={toEnd(node)} cy={node.y} r={2} />)}
            </g>
            {nodes.map(node => (
                <g key={node.entry.key} id={`workbench-panel__service-${node.entry.key}`}>
                    <circle className={toDotClass(node.entry.isCreated)} cx={node.x} cy={node.y} r={4} />
                    <text className={toNameClass(node.entry.isCreated)} x={node.x + nameGap} y={node.y + 4}>{node.entry.key}</text>
                </g>
            ))}
        </svg>
    );
}
