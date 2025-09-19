<template>
    <FieldContainer :fieldModel="props.fieldModel">
        <label class="mb-2" :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
        <select 
            :id="props.fieldModel?.id"
            class="form-select border-start-0 border-top-0 border-end-0 border-2 fw-bold rounded-0"
            :class="{
                'is-invalid': formStore.getRulesManager?.hasViolations(props.fieldModel!),
            }"
            :disabled="props.fieldModel?.isDisabled"
            :aria-label="props.fieldModel?.title"
            :value="props.fieldModel?.value"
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
        <div v-for="value in formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)" class="invalid-feedback">{{ value.message }}</div>
    </FieldContainer>
</template>

<script setup lang="ts">
import { onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import FieldContainer from "./field-container.vue";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import { ifUndefined } from "../utilities/throw";
import { validateFieldType } from "../utilities/type-validation";

interface IFieldDropdownProps {
    fieldModel: FieldModel<FieldType.Dropdown> | undefined;
}

const props = defineProps<IFieldDropdownProps>();
const router = useRouter();
const formStore = useFormStore();

// TODO
onBeforeMount(async () => {
    try {
        ifUndefined(props.fieldModel, "", "field-dropdown component requires a field model prop.");
        validateFieldType(props.fieldModel, FieldType.Dropdown);
    } catch (error) {
        console.error("[FieldModel<Field.Dropdown>]:", error);
        await router.push({ name: "error" });
    }
});
</script>

<style scoped>
.form-select.is-invalid {
    border-color: #e94444;
}

.form-select.is-invalid:focus {
    border-color: #e94444;
}

.form-select:focus {
    box-shadow: none;
    border-color: #383838;
}

.invalid-feedback {
    display: block;
}
</style>