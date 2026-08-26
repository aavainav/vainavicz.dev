import React, { createContext, useContext, useMemo, useState } from "react";
import { IDraggableItem } from "../../models/import/draggable-item";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";

export interface IDragAndDropContextValue {
    readonly draggingItem?: IDraggableItem<IImportablePerson | IImportableVehicle>;
    onDragStart(item: IDraggableItem<IImportablePerson | IImportableVehicle>): void;
    onDragEnd(): void;
}

export const DragAndDropContext = createContext<IDragAndDropContextValue | undefined>(undefined);

export function useDragAndDropContext(): IDragAndDropContextValue {
    const context = useContext(DragAndDropContext);

    if (!context) {
        throw new Error("useDragAndDropContext must be used within a DragAndDropContext.Provider.");
    }

    return context;
}

// TODO: this replaces the removed events/drag-and-drop-events emitter; wrap the import page with this provider.
export function FDragAndDropProvider({ children }: React.PropsWithChildren<{}>): React.JSX.Element {
    const [draggingItem, setDraggingItem] = useState<IDraggableItem<IImportablePerson | IImportableVehicle>>();

    const value = useMemo<IDragAndDropContextValue>(() => ({
        draggingItem,
        onDragStart: setDraggingItem,
        onDragEnd: () => setDraggingItem(undefined)
    }), [draggingItem]);

    return <DragAndDropContext.Provider value={value}>{children}</DragAndDropContext.Provider>;
}
