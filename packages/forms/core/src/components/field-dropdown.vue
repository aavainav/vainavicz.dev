<template>
    <div class="dropdown">
        <div ref="toggle" :class="{ 'show': isOpen() }">
            <!-- note: parent components overriding the toggle will need to manually hide/show the menu -->
            <slot name="toggle">
                <f-button 
                    :class="buttonClass"
                    :button-style="buttonStyle"
                    :type="buttonType"
                    :shadow="buttonShadow"
                    :size="buttonSize"
                    :variant="buttonVariant"
                    :disabled="disabled" 
                    @click="toggleDropdown">
                    <div v-if="isIconVisible()" :class="getDropdownIconClass()">
                        <i :class="getDropdownIcon()"></i>
                    </div>
                    <slot name="title" :title="title">
                        {{ title }}
                    </slot>
                    <div v-if="isArrowVisible()" :class="getArrowClass()">
                        <i :class="getArrowIcon()"></i>
                    </div>
                </f-button>
            </slot>
        </div>
        <!-- the dropdown-menu class sets a margin and causes a warning from popperJS -->
        <div :class="getMenuClass()" style="margin: 0;" ref="menu" tabindex="-1" @click="onMenuClick">
            <slot name="menu" :controller="controller">
                <f-dropdown-item v-for="(item, index) of getDropdownItems()" :key="index" :item="item" :controller="controller"></f-dropdown-item>
            </slot>
        </div>
    </div>
</template>

<script src="@forms/core/dist/components/field-dropdown"></script>

<style>
.dropdown-arrow-right {
    align-items: center;
    display: flex;
    justify-content: center;
    position: absolute;
    right: 10px;
    top: 0px;
    bottom: 0px;
}

.dropdown-icon {
    display: inline-block;
}

.dropdown-menu-stretch {
    width: 100%;
}
</style>