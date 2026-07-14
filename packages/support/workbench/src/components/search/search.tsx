import startCase from "lodash.startcase";
import React, { useState } from "react";
import { useService } from "@common/react";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";

import SearchInput from "./search-input";

import { INameValuePair, ISearchModel, SearchModel } from "../../models/search";
import { IAreaService } from "../../services/area";
import { INavigationService, IWorkbenchRoute } from "../../services/navigation";

// TODO: better way to do this? To get the area we are pulling it out of the url pathname from the router location.
function toArea(path: string): INameValuePair {
    const area = path.split("/")[1];

    if (!area) {
        throw new Error(`No area could be found in the current url path: ${path}.`);
    }

    return {
        name: startCase(area),
        value: area
    };
}

/** The search component */
export default function Search(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    const navigationService = useService<INavigationService>(INavigationService);

    // Set the area to the current route location.
    const [model, setModel] = useState<ISearchModel>(SearchModel.create({ area: toArea(navigationService.currentLocation.pathname) }));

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
        
        const area = model.area;
        const value = model.value;
        
        if (!value.trim()) return;

        // TODO: validate the search input.
        // TODO: build the url from the dropdown selection + search input.
        navigationService.navigateTo({ path: `/${area}/${value}` });
        
        setModel(prevModel => ({
            ...prevModel,
            value: ""
        }));
    };

    const onValueChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setModel(prevModel => ({
            ...prevModel,
            value: event.target.value
        }));
    };

    return (
        <SearchInput
            id="workbench"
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