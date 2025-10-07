/** Merges context attrs when creating vue elements. */
export function mergeAttrs(source: Record<string, unknown>, target: Record<string, unknown>): Record<string, unknown> {
    for (const prop of Object.keys(source)) {
        if (source[prop] == null) {
            continue;
        }

        // do not overwrite the target value
        if (target[prop] == null) {
            target[prop] = source[prop];
        }
        // merge class/style
        else if (prop === "class" || prop === "style") {
            // class = string | Record | Record[]
            // style = Record | Record[]
            target[prop] = merge(source[prop], target[prop]);
        }
    }

    return target;
}

function merge(source: any, target: any): any {
    target = Array.isArray(target) ? target : [target];

    if (Array.isArray(source)) {
        for (const item of source) {
            target.unshift(item);
        }
    }
    else {
        target.unshift(source);
    }

    return target;
}