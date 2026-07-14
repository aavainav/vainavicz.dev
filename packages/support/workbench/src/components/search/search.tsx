import startCase from "lodash.startcase";
import React, { useState } from "react";
import { useService } from "@common/react";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";

import SearchInput from "./search-input";

import { INameValuePair, SearchModel } from "../../models/search";
import { IAlertService } from "../../services/alert";
import { IAreaService } from "../../services/area";
import { INavigationService, IWorkbenchRoute } from "../../services/navigation";

// TODO: better way to do this? To get the area we are pulling it out of the url pathname from the router location.
function toArea(path: string): INameValuePair {
    // since we are splitting using the '/' as the separator, the first element in the array will be empty.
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
    const alertService = useService<IAlertService>(IAlertService);
    const areaService = useService<IAreaService>(IAreaService);
    const navigationService = useService<INavigationService>(INavigationService);

    const [model, setModel] = useState<SearchModel>(SearchModel.create({ area: toArea(navigationService.currentLocation.pathname) }));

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
        
        const area = model.area.value;
        const value = model.value;
        
        if (!value.trim()) return;

        if (!model.validate()) {
            alertService.showAlert({
                message: "There was an error validating the search input",
                type: "danger"
            });
        }

        navigationService.navigateTo({ path: `/${area}/${value}` });

        setModel(prevModel => prevModel.copy({ value: "" }));
    };

    const onValueChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setModel(prevModel => prevModel.copy({ value: event.target.value }));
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