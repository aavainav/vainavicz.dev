import React from "react";

import { CListGroup } from "@common/ui/dist/components/list-group";

export default function ReportSearchResults(): React.JSX.Element {
    return (
        <CListGroup type="flush">
            <CListGroup.Item>Item 1</CListGroup.Item>
            <CListGroup.Item>Item 2</CListGroup.Item>
            <CListGroup.Item>Item 3</CListGroup.Item>
        </CListGroup>
    );
}