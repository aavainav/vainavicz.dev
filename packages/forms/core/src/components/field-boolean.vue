<template>
    <FieldContainer class="form-check" :fieldModel="props.fieldModel">
        <input 
        :id="props.fieldModel?.id"
            class="form-check-input border-2 rounded-0" 
            :class="{
                'is-invalid': formStore.getRulesManager?.hasViolations(props.fieldModel!),
            }" 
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
        <label class="form-check-label" :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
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

interface IFieldBooleanProps {
    fieldModel: FieldModel<FieldType.Boolean> | undefined;
}

const props = defineProps<IFieldBooleanProps>();
const router = useRouter();
const formStore = useFormStore();

onBeforeMount(async () => {
    try {
        ifUndefined(props.fieldModel, "", "field-boolean component requires a field model prop.");
        validateFieldType(props.fieldModel, FieldType.Boolean);
    } catch (error) {
        console.error("[FieldModel<Field.Boolean>]:", error);
        await router.push({ name: "error" });
    }
});
</script>

<style scoped>
.invalid-feedback {
    display: block;
}
</style>
