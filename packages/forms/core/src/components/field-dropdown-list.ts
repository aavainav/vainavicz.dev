import { defineComponent, nextTick, PropType, reactive, ref } from "vue";
import { IDropdownController, Placement, State } from "./field-dropdown";
import FFieldDropdown from "./field-dropdown.vue";
import FFieldInput, { IAsyncCallback, IFieldInputComponent } from "./field-input";
import FListGroup from "./list-group";
import FListGroupCheckbox from "./list-group-checkbox";
import { Filter, IFilterRef, IFilterable } from "../utilities/filterable";

export type DropdownListSearchPredicate = (item: IDropdownListItem, text: string) => boolean;
type DropdownListEvents = "update:all" | "update:selection";

export interface IDropdownListItem {
    readonly key: string;
    readonly value: string;
    readonly description?: string;
}  

export interface IDropdownListSelection { 
    readonly areAllItemsSelected: boolean;
    readonly current: string | string[] | undefined;
}

export interface IDropdownListInfo {
    /** True if the dropdown list does not contain any items. */
    readonly empty: boolean;
}

/** Provides a title to display based on the current state of the items in the list. */
export interface IDropdownListTitleProvider {
    all?: string | (() => string);
    none?: string | ((info: IDropdownListInfo) => string);
    multiple?: string | ((items: IDropdownListItem[]) => string);
    single?: string | ((item: IDropdownListItem) => string);
}

/** Represents a filterable target whose filter will be applied whenever the selection in the dropdown list has changed. */
export interface IDropdownListFilterTarget<TData> {
    /** The target object to apply a filter against. */
    readonly target: IFilterable<TData>;
    /** A filter to apply whenever the selection has changed. */
    readonly filter: (selection: IDropdownListSelection, data: TData) => boolean;
}

export interface IDropdownListItemWithState extends IDropdownListItem {
    isChecked: boolean;
    isHidden: boolean;
}

interface IDropdownListProps {
    readonly all: boolean;
    readonly autoClose: boolean;
    readonly filterFor?: IDropdownListFilterTarget<any>;
    readonly multiple: boolean;
    readonly placeholder?: string;
    readonly selection?: string[] | string;
    readonly showCheckAll: boolean;
    readonly items: string[] | IDropdownListItem[] | (() => Promise<string[]>) | (() => Promise<IDropdownListItem[]>);
    readonly titleProvider?: IDropdownListTitleProvider | (() => Promise<IDropdownListTitleProvider>);
    readonly search?: DropdownListSearchPredicate;
}

const defaultTitleProvider: IDropdownListTitleProvider = {
    all: "All Items",
    multiple: items => `${items.length} Items`,
    single: item => item.value
};

class DropdownList { 
    private readonly checkedItems = new Map<string, IDropdownListItemWithState>();

    private dropdownController: IDropdownController;
    private currentTitleProvider: IDropdownListTitleProvider;
    private currentFilter?: IFilterRef<any>;
    private loading?: Promise<void>;

    loadedItems: IDropdownListItemWithState[] = reactive([]);
    allChecked = ref(false);
    allIndeterminate = ref(false);
    isFilterApplied = ref(false);
    isLoading = ref(false);
    isMenuTop = ref(false);
    isTitlePlaceholder = ref(false);
    simple = ref(true);
    title = ref("");

    constructor(
        private readonly props: IDropdownListProps,
        private readonly emit: (event: DropdownListEvents, ...args: any[]) => void) {
    }

    clearFilter(): void {
        if (this.isFilterApplied.value) {
            this.loadedItems.forEach(item => item.isHidden = false);
            this.isFilterApplied.value = false;
        }
    }

    dropdownInitialized(controller: IDropdownController): void {
        this.dropdownController = controller;
    }

    getFilteredItems(): IDropdownListItemWithState[] {
        return this.isFilterApplied
            ? this.loadedItems.filter(item => !item.isHidden)
            : this.loadedItems;
    }

    getSearchCallback(): IAsyncCallback {
        return {
            minChars: 1,
            input: value => {
                this.applySearch(value);
                return Promise.resolve(true);                
            }
        };
    }

    handleAllCheckedChanged(): void {
        this.checkedItems.forEach(item => item.isChecked = false);
        this.checkedItems.clear();

        if (this.allChecked.value) {   
            for (const item of this.loadedItems) {
                item.isChecked = true;
                this.checkedItems.set(item.key, item);
            }
        }

        this.handleSelectionChanged();
    }

    handleItemCheckedChanged(item: IDropdownListItemWithState): void {
        // this function will be invoked when an item has already changed and will be raised by the underlying checkbox

        if (!item.isChecked) {
            this.checkedItems.delete(item.key);
        }
        else {
            if (!this.props.multiple) {
                this.checkedItems.forEach(item => item.isChecked = false);
                this.checkedItems.clear();
            }

            this.checkedItems.set(item.key, item);
        }

        this.handleSelectionChanged();
    }

    handleMenuHidden(): void {
        this.clearFilter();
    }

    handleMenuShown(listHeight: number): void {
        // note: this is also invoked when the popperjs menu is first updated because the input does not 
        // properly get focus on the show event when the menu is first being rendered

        
        // scroll the first checked item into view
        let scrollTo: HTMLElement | undefined;
        for (const item of this.checkedItems.values()) {
            const el = document.getElementById(item.key);
            if (el && el.offsetTop > listHeight) {
                if (!scrollTo) {
                    scrollTo = el;
                }
                else if (scrollTo.offsetTop > el.offsetTop) {
                    scrollTo = el;
                }
            }
        }

        if (scrollTo) {
            scrollTo.scrollIntoView(true);
        }
    }

    handleMenuUpdated(state: State): void {
        this.isMenuTop.value = state.placement.startsWith("top");
    }

    load(): void {
        const loadItems = () => Array.isArray(this.props.items) ? Promise.resolve(this.props.items) : this.props.items();
        const loadTitleProvider = async () => {
            const provider = await (typeof this.props.titleProvider === "function" ? this.props.titleProvider() : Promise.resolve(this.props.titleProvider));

            return {
                all: provider && provider.all || defaultTitleProvider.all,
                none: provider && provider.none || defaultTitleProvider.none,
                multiple: provider && provider.multiple || defaultTitleProvider.multiple,
                single: provider && provider.single || defaultTitleProvider.single,
            };
        };

        this.isLoading.value = true;
        this.loading = Promise.all([loadItems(), loadTitleProvider()]).then(result => {
            this.currentTitleProvider = result[1];
            this.simple.value = true;
            result[0].forEach((item: string | IDropdownListItem) => {
                const itemWithState = this.toItemWithState(item);
                this.loadedItems.push(itemWithState);

                // if none of the items have a description render in 'simple mode'
                this.simple.value = this.simple.value && !itemWithState.description;

                if (itemWithState.isChecked) {
                    this.checkedItems.set(itemWithState.key, itemWithState);
                }
            });
        })
        .finally(() => this.isLoading.value = false);

        this.loading!.then(() => {
            this.updateAll();
            this.updateTitle();
            this.loading = undefined;
        });
    }

    showCheckAll(): boolean {
        return this.props.showCheckAll && this.props.multiple;
    }

    private applyFilter(selection: IDropdownListSelection): void {
        if (this.props.filterFor) {
            if (selection.areAllItemsSelected) {
                if (this.currentFilter) {
                    this.currentFilter.remove();
                    this.currentFilter = undefined;
                }
            }
            else {
                const filter = this.props.filterFor.filter;
                const predicate: Filter<any> = data => filter(selection, data);

                if (this.currentFilter) {
                    this.currentFilter.replace(predicate);
                }
                else {
                    this.currentFilter = this.props.filterFor.target.applyFilter(predicate);
                }
            }
        }
    }

    private applySearch(text: string): void {
        if (!text) {
            this.clearFilter();
            return;
        }

        const predicate = this.props.search || this.defaultSearch;
        this.loadedItems.forEach(item => item.isHidden = !predicate(item, text));
        this.isFilterApplied.value = true;
    }

    private defaultSearch(item: IDropdownListItemWithState, input: string): boolean {
        return item.value.toLocaleLowerCase().startsWith(input.toLocaleLowerCase());
    }

    private handleSelectionChanged(): void {
        const getSelection = () => {
            const keys = Array.from(this.checkedItems.values()).map(item => item.key);
            return this.props.multiple ? keys : keys.length > 0 && keys[0] || undefined;
        };

        this.updateAll();
        this.updateTitle();

        if (!this.props.multiple && this.props.autoClose) {
            this.dropdownController.hideMenu();
        }

        const selection = getSelection();
        this.applyFilter({ areAllItemsSelected: this.allChecked.value, current: selection });
        this.emit("update:selection", selection);
    }

    private toItemWithState(item: string | IDropdownListItem): IDropdownListItemWithState {
        const hasSelection = Array.isArray(this.props.selection) ? !!this.props.selection.length : !!this.props.selection;
        item = typeof item === "string" ? { key: item, value: item } : item;

        return {
            ...item,
            isHidden: false,
            // if no selection is provided and all is true, check the item; otherwise, see if it is currently selected
            isChecked: (!hasSelection && this.props.all) || (Array.isArray(this.props.selection) 
                ? this.props.selection.includes(item.key) 
                : this.props.selection === item.key)
        };
    }

    private updateAll(): void {
        if (this.showCheckAll()) {
            const old = this.allChecked.value;
            this.allChecked.value = this.checkedItems.size === this.loadedItems.length;
            this.allIndeterminate.value = this.checkedItems.size > 0 && this.checkedItems.size < this.loadedItems.length;

            if (old !== this.allChecked.value) {
                this.emit("update:all", this.allChecked.value);
            }
        }
    }

    private updateTitle(): void {
        const checkedItems = Array.from(this.checkedItems.values());
        const getTitle = (value: string | ((...args: any[]) => string) | undefined, ...args: any[]) => {
            return !value ? "" : typeof value === "function" ? value(...args) : value;
        }

        this.isTitlePlaceholder.value = false;

        if (!checkedItems.length) {
            const list: IDropdownListInfo = { empty: !this.loadedItems.length };
            this.title.value = getTitle(this.currentTitleProvider.none, list);

            if (!this.title.value) {
                this.title.value = this.props.placeholder || "";
                this.isTitlePlaceholder.value = true;
            }
        }
        else if (checkedItems.length === 1) {
            this.title.value = getTitle(this.currentTitleProvider.single, checkedItems[0]);
        }
        else if (checkedItems.length < this.loadedItems.length) {
            this.title.value = getTitle(this.currentTitleProvider.multiple, checkedItems);
        }
        else {
            this.title.value = getTitle(this.currentTitleProvider.all);
        }
    }
}

export default defineComponent({
    name: "FFieldDropdownList",
    components: {
        FFieldDropdown,
        FFieldInput,
        FListGroup,
        FListGroupCheckbox
    },
    emits: ["update:all", "update:selection"],
    props: {
        all: { type: Boolean, default: false },
        allLabel: { type: String },
        autoClose: { type: Boolean, default: true },
        disabled: { type: Boolean, default: false },
        disableSearch: { type: Boolean, default: false },
        filterFor: { type: Object as PropType<IDropdownListFilterTarget<any>> },
        multiple: { type: Boolean, default: false },
        invalid: { type: Boolean, default: false },
        valid: { type: Boolean, default: false },
        placeholder: { type: String },
        selection: { type: [Array, String] },
        maxHeight: { type: Number, default: 300 },
        menuPlacement: { type: String as PropType<Placement>, default: "bottom-start" },
        items: { type: [Array, Function], required: true },
        titleProvider: { type: [Object, Function] },
        search: { type: Function as PropType<DropdownListSearchPredicate> },
        showCheckAll: { type: Boolean, default: false },
    },
    setup: (props, context) => {
        if (Array.isArray(props.selection) && !props.multiple) {
            throw new Error("multiple must be true if selection is an array.");
        }

        const input = ref<IFieldInputComponent>();
        const list = ref<HTMLElement>();
        const dropdownList = new DropdownList(<IDropdownListProps><unknown>props, context.emit);
        dropdownList.load();

        return {
            allChecked: dropdownList.allChecked,
            allIndeterminate: dropdownList.allIndeterminate,
            clearFilter: dropdownList.clearFilter.bind(dropdownList),
            dropdownInitialized: dropdownList.dropdownInitialized.bind(dropdownList),
            getAllLabel: () => props.allLabel || "All Items",
            getDropdownButtonClass: () => {
                let result = "dropdown-list-btn";
        
                // include these on the button since the button handles the border
                if (props.invalid) {
                    result += " is-invalid";
                }
        
                if (props.valid) {
                    result += " is-valid";
                }
        
                return result;
            },
            // these classes are needed for the root element so that the field can properly function with bootstrap
            getDropdownClass: () => ({ "is-invalid": props.invalid, "is-valid": props.valid }),
            getDropdownListMenuStyle: () => ({ "max-height": props.maxHeight + "px" }),
            getFilteredItems: dropdownList.getFilteredItems.bind(dropdownList),
            getSearchCallback: dropdownList.getSearchCallback.bind(dropdownList),
            handleAllCheckedChanged: dropdownList.handleAllCheckedChanged.bind(dropdownList),
            handleItemCheckedChanged: dropdownList.handleItemCheckedChanged.bind(dropdownList),
            handleMenuHidden: dropdownList.handleMenuHidden.bind(dropdownList),
            handleMenuShown: () => {
                // auto-focus the search box if it is visible
                nextTick(() => {
                    if (input.value) {
                        input.value.focus();
                    }
                });
                
                dropdownList.handleMenuShown(list.value!.clientHeight);
            },
            handleMenuUpdated: dropdownList.handleMenuUpdated.bind(dropdownList),
            input,
            isLoading: dropdownList.isLoading,
            isPlaceholderVisible: dropdownList.isTitlePlaceholder,
            list,
            showCheckAll: dropdownList.showCheckAll.bind(dropdownList),
            showSearchBottom: () => !props.disableSearch && dropdownList.isMenuTop.value,
            showSearchTop: () => !props.disableSearch && !dropdownList.isMenuTop.value,
            simple: dropdownList.simple,
            title: dropdownList.title
        };
    }
});