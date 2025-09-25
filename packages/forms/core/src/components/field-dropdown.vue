<template>
    <FieldContainer :fieldModel="props.fieldModel" :custom-classes="props.borderOptions">
        <label 
            class="form-select-label ms-1 mb-0 text-uppercase position-absolute" 
            :class="{
                'fs-6': props.labelFontSize === FontSize.Small,
                'fs-5': props.labelFontSize === FontSize.Medium,
                'fs-4': props.labelFontSize === FontSize.Large,
            }" 
            :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
        <select 
            :id="props.fieldModel?.id"
            class="form-select fw-bold h-100 rounded-0 ps-2 pt-3 pe-2 pb-1 border-0"
            :class="[
                {
                    'is-invalid': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Error,
                    'is-invalid is-warning': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Warning,
                    'fs-6': props.fontSize === FontSize.Small,
                    'fs-5': props.fontSize === FontSize.Medium,
                    'fs-4': props.fontSize === FontSize.Large,
                }, 
                props.customClasses
            ]"
            :disabled="props.fieldModel?.isDisabled"
            :aria-label="props.fieldModel?.title"
            :value="props.fieldModel?.value"
            @focus="formStore.setFieldHasFocus(props.fieldModel?.id, true)"
            @blur="formStore.setFieldHasFocus(props.fieldModel?.id, false)"
            @input="(e: Event) => {
                if (props.fieldModel) {
                    formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value);
                }
            }"
            :ref="(el) => {
                if (props.fieldModel) {
                    formStore.setFieldInputRef(props.fieldModel.id, el as HTMLInputElement);
                }
            }">
            <option value=""><!--Empty option--></option>
            <option v-if="(props.fieldModel?.dropdownItems!).length > 0" v-for="item in props.fieldModel?.dropdownItems" :key="item.code" :value="item.code">
                {{ item.description }}
            </option>
            <option v-else disabled>No options available</option>
        </select>
    </FieldContainer>
</template>

<script setup lang="ts">
// @name FieldDropdown
import FieldContainer from "./field-container.vue";
import FieldModel, { FieldType, FontSize } from "../models/field";
import { RuleViolationSeverity } from "../models/validation/rule-violation";
import { useFormStore } from "../stores/form";

interface IFieldDropdownProps {
    fieldModel: FieldModel<FieldType.Dropdown> | undefined;
    labelFontSize?: FontSize;
    fontSize?: FontSize;
    borderOptions?: Array<string>;
    customClasses?: Array<string>;
}

const props = withDefaults(defineProps<IFieldDropdownProps>(), {
    labelFontSize: FontSize.Small,
    fontSize: FontSize.Medium
});

const formStore = useFormStore();
</script>

<style scoped>
.form-select.fs-4, .form-select-label.fs-4 {
    font-size: 1.5rem !important;
}

.form-select.fs-5, .form-select-label.fs-5 {
    font-size: 1rem !important;
}

.form-select.fs-6, .form-select-label.fs-6 {
    font-size: 0.65rem !important;
}

.form-select.is-warning {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffc107' viewBox='0 0 16 16'%3e%3cpath d='M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z'/%3e%3cpath d='M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z'/%3e%3c/svg%3e");
}

.form-select:focus {
    box-shadow: inset 0 0 4px #42a4ff;
}

.form-select.is-invalid:focus {
    box-shadow: inset 0 0 4px #e94444;
}
</style>