<template>
    <f-field-dropdown
        class="dropdown-list form-select"
        menu-padding="none"
        menu-width="stretch"
        button-style="default"
        button-variant="none"
        :button-class="getDropdownButtonClass()"
        :class="getDropdownClass()"
        :disabled="disabled" 
        :title="title" 
        :menu-placement="menuPlacement"
        @initialized="dropdownInitialized"
        @hide="handleMenuHidden"
        @menu="handleMenuUpdated"
        @menu-first-update="handleMenuShown"
        @show="handleMenuShown">
        <template v-slot:title="props">
            <span v-if="!!props.title" :class="{ 'dropdown-list-placeholder': isPlaceholderVisible }">{{ props.title }}</span>
            <!-- the &nbsp; is necessary for the height to be calculated properly when the title is empty -->
            <span v-else>&nbsp;</span>
        </template>
        <template v-slot:menu>
            <div v-if="isLoading">
                <!-- TODO: build this out -->
                Loading...
            </div>
            <div v-else>
                <f-field-input v-if="showSearchTop()" ref="input" class="dropdown-list-search" :async="getSearchCallback()" @clear="clearFilter"></f-field-input>
                <div v-if="showSearchTop()" class="dropdown-divider m-0"></div>

                <div ref="list" class="dropdown-list-item-container">
                    <div :style="getDropdownListMenuStyle()" class="dropdown-list-item-container-inner">
                        <f-list-group :borderless="simple" :flush="!simple">
                            <f-list-group-checkbox
                                v-if="showCheckAll()"
                                id="__all"
                                :indeterminate="allIndeterminate"
                                v-model="allChecked" 
                                @input="handleAllCheckedChanged()">
                                <strong>{{ getAllLabel() }}</strong>
                            </f-list-group-checkbox>
                            <f-list-group-checkbox 
                                v-for="item of getFilteredItems()" 
                                :key="item.key" 
                                :id="item.key" 
                                :label="item.value"
                                :description="item.description"
                                v-model="item.isChecked" 
                                @input="handleItemCheckedChanged(item)">
                            </f-list-group-checkbox>
                        </f-list-group>
                    </div>
                </div>

                <div v-if="showSearchBottom()" class="dropdown-divider m-0"></div>
                <f-field-input v-if="showSearchBottom()" ref="input" class="dropdown-list-search" :async="getSearchCallback()" @clear="clearFilter"></f-field-input>
            </div>                  
        </template>
    </f-field-dropdown>
</template>

<script src="@forms/core/dist/components/field-dropdown-list"></script>

<style scoped>
.dropdown {
    &.is-invalid {
        background-image: none;
    }
    
    &.is-valid {
        background-image: none;
    }
}

.dropdown-list {
    background-image: none !important;
    border: 0 !important;
    padding: 0 !important;
}

.dropdown-list-btn {
    text-align: left;
    width: 100%;
}

.dropdown-list-item-container {
    display: flex;
    flex: 1;
    overflow-y: auto;
}

.dropdown-list-item-container-inner {
    display: flex;
    flex: 1;
    flex-direction: column;
}

.dropdown-list-search {
    border-style: hidden;
    padding-left: 1.5rem;

    &:focus {
        box-shadow: none !important;
        outline: none !important;
    }
}
</style>