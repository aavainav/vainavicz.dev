<template>
    <FieldContainer :fieldModel="props.fieldModel" :customClasses="props.borderOptions">
        <div class="d-flex align-items-center">
            <input 
            :id="props.fieldModel?.id"
                class="form-check-input mt-0 me-1 border-2 rounded-0" 
                :class="[
                    {
                        'is-invalid': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Error,
                        'is-invalid is-warning': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Warning,
                        'fs-6': props.checkboxSize === FontSize.Small,
                        'fs-5': props.checkboxSize === FontSize.Medium,
                        'fs-4': props.checkboxSize === FontSize.Large,
                    }, 
                    props.customClasses
                ]" 
                type="checkbox" 
                :checked="Boolean(props.fieldModel?.value)"
                @input="(e: Event) => {
                    if (props.fieldModel) {
                        formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).checked);
                    }
                }"
                :ref="(el) => {
                    if (props.fieldModel) {
                        formStore.setFieldInputRef(props.fieldModel.id, el as HTMLInputElement);
                    }
                }">
            <label 
                class="form-check-label text-uppercase"
                :class="{
                    'fs-6': props.labelFontSize === FontSize.Small,
                    'fs-5': props.labelFontSize === FontSize.Medium,
                    'fs-4': props.labelFontSize === FontSize.Large,
                }" 
                :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
        </div>
    </FieldContainer>
</template>

<script setup lang="ts">
import FieldContainer from "./field-container.vue";
import FieldModel, { FieldType, FontSize } from "../models/field";
import { RuleViolationSeverity } from "../models/validation/rule-violation";
import { useFormStore } from "../stores/form";

interface IFieldBooleanProps {
    fieldModel: FieldModel<FieldType.Boolean> | undefined;
    checkboxSize?: FontSize;
    labelFontSize?: FontSize;
    borderOptions?: Array<string>;
    customClasses?: Array<string>;
}

const props = withDefaults(defineProps<IFieldBooleanProps>(), {
    checkboxSize: FontSize.Medium,
    labelFontSize: FontSize.Small
});

const formStore = useFormStore();
</script>

<style scoped>
.form-check-input.fs-4, .form-check-label.fs-4 {
    font-size: 1.5rem !important;
}

.form-check-input.fs-5, .form-check-label.fs-5 {
    font-size: 1rem !important;
}

.form-check-input.fs-6, .form-check-label.fs-6 {
    font-size: 0.65rem !important;
}

.form-check-input.is-warning, .form-check-input.is-warning:focus {
    border-color: #ffc107;
}
</style>
