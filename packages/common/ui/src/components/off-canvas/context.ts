import { createContext, useContext } from "react";

interface IOffCanvasContext {
    /** An indicator on whether or not to show the off canvas component. */
    showOffCanvas: boolean;
    /** The handler for closing the off canvas. */
    hideOffCanvas: () => void;
}

export const COffCanvasContext = createContext<IOffCanvasContext | undefined>(undefined);

export const useCOffCanvas = () => {
    const context = useContext(COffCanvasContext);

    if (!context) {
        throw new Error("Offcanvas header and body components must be used within <COffCanvas>");
    }

    return context;
};