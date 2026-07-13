import React, { useState } from "react";
import { useService } from "@common/react";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";
import CSearchInput from "@common/ui/dist/components/search-input";

import { ISearchModel } from "../models/search";
import { IAreaService } from "../services/area";
import { INavigationService } from "../services/navigation";

interface ISearchProps {
    readonly model: ISearchModel;
}

interface ISearchState {
    area: object;
    value: string;
}

/** The search component */
export default function Search({ model }: ISearchProps): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    const navigationService = useService<INavigationService>(INavigationService);

    const [searchState, setSearchState] = useState<ISearchState>({ area: model.area, value: model.value });

    const getItems = (): Array<ICDropdownItem<any>> => {
        const items = areaService.getMenus()
            .map(menu => ({
                name: menu.title,
                value: (menu.href || menu.route?.path)! 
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
        
        const area = searchState.area;
        const value = searchState.value;
        
        if (!value.trim()) return;

        // TODO: validate the search input.
        // TODO: build the url from the dropdown selection + search input.
        navigationService.navigateTo({ path: `/${area}/${value}` });
        
        setSearchState({ area: searchState.area, value: "" });
    };

    const onValueChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setSearchState({ area: searchState.area, value: event.target.value });
    };

    return (
        <CSearchInput
            id="workbench"
            items={getItems()}
            placeholder="Search..."
            rows={1}
            value={searchState.value}
            onKeyDown={onKeyDown}
            onSubmit={onSubmit}
            onValueChange={onValueChange}
        />
    );
}