import startCase from "lodash.startcase";
import React, { useState } from "react";
import { useService } from "@common/react";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";

import SearchInput from "./search-input";

import { INameValuePair, SearchModel } from "../../models/search";
import { IAreaService } from "../../services/area";
import { INavigationService, IWorkbenchRoute } from "../../services/navigation";
import { IToastService } from "../../services/toast";

function getAreaFromPath(path: string): INameValuePair {
    // Fallback to the overview page if no path can be determined from the url.
    const area = path.split("/").filter(Boolean)[0] || "overview";

    return {
        name: startCase(area),
        value: area
    };
}

/** The search component */
export default function Search(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    const navigationService = useService<INavigationService>(INavigationService);
    const toastService = useService<IToastService>(IToastService);

    const [model, setModel] = useState<SearchModel>(SearchModel.create({ area: getAreaFromPath(navigationService.currentLocation.pathname) }));

    const getItems = (): Array<ICDropdownItem<IWorkbenchRoute>> => {
        const items = areaService.getMenus()
            .map(menu => ({
                name: menu.title,
                value: menu.route 
            }));

        return items;
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();

            onSubmit();
        }
    };

    const onSubmit = (event?: React.SubmitEvent<HTMLFormElement>) => {
        if (event) event.preventDefault();
        
        if (!model.value.trim()) return;

        const clone = model.copy();
        
        if (clone.validate()) {
            navigationService.navigateTo({ path: `/${clone.area.value}/${clone.value}` });
            setModel(prev => prev.copy({ value: "" }));
        } else {
            setModel(clone);
            toastService.showToast({ message: clone.errors.value ?? "", type: "danger" });
        }
    };

    const onValueChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setModel(prevModel => prevModel.copy({ value: event.target.value }));
    };

    return (
        <SearchInput
            id="workbench"
            isValid={!model.hasError()}
            items={getItems()}
            placeholder="Search..."
            rows={1}
            selectedItem={model.area}
            value={model.value}
            onKeyDown={onKeyDown}
            onSubmit={onSubmit}
            onValueChange={onValueChange}
        />
    );
}