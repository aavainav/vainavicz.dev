import startCase from "lodash.startcase";
import React, { useState } from "react";
import { useService } from "@common/react";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";

import SearchInput from "./search-input";

import { INameValuePair, ISearchModel, SearchModel } from "../../models/search";
import { IAreaService } from "../../services/area";
import { IFormService } from "../../services/form";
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
    const areaService = useService<IAreaService>(IAreaService);
    const formService = useService<IFormService>(IFormService);
    const navigationService = useService<INavigationService>(INavigationService);

    const [model, setModel] = useState<ISearchModel>(SearchModel.create({ area: toArea(navigationService.currentLocation.pathname) }));

    // Set the area to the current route location.
    const editableForm = formService.createEditableForm<ISearchModel, any>({
        data: model,
        validate: data => {
            const result = data.validate();
            return result;
        },
        save: data => {
            const area = data.area;
            const value = data.value;
            
            if (!value.trim()) return;

            navigationService.navigateTo({ path: `/${area}/${value}` });
        }
    });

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
        
        editableForm.saveChanges();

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
            selectedItem={editableForm.data.area}
            value={editableForm.data.value}
            onKeyDown={onKeyDown}
            onSubmit={onSubmit}
            onValueChange={onValueChange}
        />
    );
}