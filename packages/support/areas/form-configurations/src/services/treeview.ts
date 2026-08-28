import { createService, Singleton } from "@shrub/core";

import { ICTreeviewNode } from "@common/ui/dist/components/treeview";

export const ITreeviewService = createService<ITreeviewService>("area-form-configuration-treeview-service");

export interface ITreeviewService {
    /** Builds a treeview node for every component and its nested components/columns, labeled by the field's label/key/type. */
    buildModelTree: (components: unknown) => Array<ICTreeviewNode>;
    /** Builds a treeview node for every component that has a non-empty `validate` object, with one leaf child per validation rule. */
    buildValidationTree: (components: unknown) => Array<ICTreeviewNode>;
}

function getComponentLabel(component: Record<string, unknown>): string {
    if (typeof component.label === "string" && component.label.length > 0) {
        return component.label;
    }

    if (typeof component.key === "string" && component.key.length > 0) {
        return component.key;
    }

    return typeof component.type === "string" ? component.type : "component";
}

function componentsToModelNodes(value: unknown, parentId: string): Array<ICTreeviewNode> {
    if (!Array.isArray(value)) {
        return [];
    }

    const nodes: Array<ICTreeviewNode> = [];

    value.forEach((entry, index) => {
        // formio table components nest a row of columns as a plain array instead of a component object.
        if (Array.isArray(entry)) {
            nodes.push(...componentsToModelNodes(entry, `${parentId}-${index}`));
            return;
        }

        if (!entry || typeof entry !== "object") {
            return;
        }

        const component = entry as Record<string, unknown>;
        const id = typeof component.key === "string" && component.key.length > 0 ? component.key : `${parentId}-${index}`;

        const children = [
            ...componentsToModelNodes(component.components, id),
            ...componentsToModelNodes(component.columns, id)
        ];

        nodes.push({
            id,
            label: getComponentLabel(component),
            badge: typeof component.type === "string" ? component.type : undefined,
            children: children.length > 0 ? children : undefined
        });
    });

    return nodes;
}

/** Walks a formio `components` value and invokes the visitor for every component found, recursing into `components` and `columns`. */
function walkComponents(components: unknown, visit: (component: Record<string, unknown>) => void): void {
    if (!Array.isArray(components)) {
        return;
    }

    for (const entry of components) {
        if (Array.isArray(entry)) {
            walkComponents(entry, visit);
            continue;
        }

        if (!entry || typeof entry !== "object") {
            continue;
        }

        const component = entry as Record<string, unknown>;
        visit(component);

        walkComponents(component.components, visit);
        walkComponents(component.columns, visit);
    }
}

@Singleton
export class TreeviewService implements ITreeviewService {
    buildModelTree(components: unknown): Array<ICTreeviewNode> {
        return componentsToModelNodes(components, "root");
    }

    buildValidationTree(components: unknown): Array<ICTreeviewNode> {
        const nodes: Array<ICTreeviewNode> = [];
        let visitedCount = 0;

        walkComponents(components, component => {
            const index = visitedCount++;
            const validation = component.validations;

            if (!validation || !Array.isArray(validation)) {
                return;
            }

            const rules = Object.entries(<Array<Record<string, unknown>>>validation)
                .filter(([, value]) => value !== undefined && value !== null && Object.keys(value).length !== 0);

            if (rules.length === 0) {
                return;
            }

            const id = `${typeof component.key === "string" && component.key.length > 0 ? component.key : "component"}-${index}`;

            nodes.push({
                id,
                label: getComponentLabel(component),
                badge: typeof component.type === "string" ? component.type : undefined,
                children: rules.map(([ruleName, ruleValue]) => ({
                    id: `${id}-${ruleName}`,
                    label: `${ruleName}: ${String(ruleValue.message)}`
                }))
            });
        });

        return nodes;
    }
}
