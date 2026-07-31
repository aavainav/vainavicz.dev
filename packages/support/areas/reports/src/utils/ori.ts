/** Gets the two char state abbreviation from an ori. */
export function getStateFromOri(id: number, ori: string): string {
    if (!ori) {
        throw new Error (`Report with form instance id: ${id} is missing their agency ori.`)
    }

    return ori.slice(0, 2).toLowerCase();
}