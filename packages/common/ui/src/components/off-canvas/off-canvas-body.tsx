import * as React from "react";

export interface ICOffCanvasBodyProps {

}

export const COffCanvasBody = ({ children }: React.PropsWithChildren<ICOffCanvasBodyProps>): React.JSX.Element => {
    return (
        <div className="offcanvas-body">
            {children}
        </div>
    );
}