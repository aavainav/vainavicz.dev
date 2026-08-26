import React from "react";
import { IDraggableItem } from "../../models/import/draggable-item";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";
import { useDragAndDropContext } from "../dropzone/drag-and-drop-context";

interface IFDraggableItemProps {
    readonly itemData: IDraggableItem<IImportablePerson | IImportableVehicle>;
}

export default function FDraggableItem({ itemData, children }: React.PropsWithChildren<IFDraggableItemProps>): React.JSX.Element {
    const { onDragStart, onDragEnd } = useDragAndDropContext();

    const handleDragStart = (event: React.DragEvent): void => {
        const dataType = `application/f-importable-${itemData.type}`;
        event.dataTransfer.setData(dataType, JSON.stringify(itemData));

        onDragStart(itemData);
    };

    return (
        <div draggable onDragStart={handleDragStart} onDragEnd={onDragEnd}>
            {children}
        </div>
    );
}
