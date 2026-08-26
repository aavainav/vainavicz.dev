import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";
import { IDraggableItem, DraggableItemType } from "../../models/import/draggable-item";
import { Dropzone } from "../../models/import/dropzone";
import { DropzoneHelper } from "../../models/import/dropzone-helper";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";
import { useDragAndDropContext } from "./drag-and-drop-context";

interface IFDropzoneProps {
    readonly dropzone: Dropzone<IImportablePerson | IImportableVehicle>;
    readonly type: DraggableItemType;
    /** Invoked with the updated dropzone once an item has been dropped; the caller is responsible for storing it back onto the owning page. */
    onDrop?: (dropzone: Dropzone<IImportablePerson | IImportableVehicle>) => void;
}

export default function FDropzone({ dropzone, type, children, onDrop }: React.PropsWithChildren<IFDropzoneProps>): React.JSX.Element {
    const { draggingItem } = useDragAndDropContext();

    const isDragging = draggingItem !== undefined;
    const isValid = !draggingItem || draggingItem.type === type;

    const handleDrop = (event: React.DragEvent): void => {
        event.preventDefault();

        const data = event.dataTransfer.getData(`application/f-importable-${type}`);
        if (!data) {
            return;
        }

        const item = JSON.parse(data) as IDraggableItem<IImportablePerson | IImportableVehicle>;

        if (DropzoneHelper.isValidType<IImportablePerson>(item as IDraggableItem<IImportablePerson>) || DropzoneHelper.isValidType<IImportableVehicle>(item as IDraggableItem<IImportableVehicle>)) {
            onDrop?.(dropzone.onDrop(item.data));
        }
    };

    return (
        <div
            className={buildClasses(isDragging ? "dropzone-dragging" : "", !isValid ? "dropzone-invalid" : "")}
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
        >
            {children}
        </div>
    );
}
