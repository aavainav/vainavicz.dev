<template>
    <FieldContainer :fieldModel="props.fieldModel">
        <label class="form-label" :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
        <input 
            :id="props.fieldModel?.id"
            class="form-control border-start-0 border-top-0 border-end-0 border-3 fw-bold rounded-0"
            :class="{
                'is-invalid': formStore.getRulesManager?.hasViolations(props.fieldModel!),
            }"
            :value="props.fieldModel?.value"
            :disabled="props.fieldModel?.isDisabled"
            @input="(e: Event) => {
                if (props.fieldModel) {
                    formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value);
                }
            }"
            :ref="(el) => {
                if (props.fieldModel) {
                    formStore.setFieldInputRef(props.fieldModel.id, el as HTMLInputElement);
                }
            }"
            placeholder=""
            
        />
        <div v-for="value in formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)" class="invalid-feedback">{{ value.message }}</div>
    </FieldContainer>
</template>

<script setup lang="ts">
// @name FieldString
import { useRouter } from "vue-router";
import { onBeforeMount } from "vue";
import FieldContainer from "./field-container.vue"; 
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import { ifUndefined } from "../utilities/throw";
import { validateFieldType } from "../utilities/type-validation";

interface IFieldStringProps {
    fieldModel: FieldModel<FieldType.String> | undefined;
}

const props = defineProps<IFieldStringProps>();
const router = useRouter();
const formStore = useFormStore();

onBeforeMount(async () => {
    try {
        ifUndefined(props.fieldModel, "", "field-string component requires a field model prop.");
        validateFieldType(props.fieldModel, FieldType.String);
    } catch (error) {
        console.error("[FieldModel<Field.String>]:", error);
        await router.push({ name: "error" });
    }
});
</script>

<style scoped>
.form-control:focus {
    box-shadow: none;
    border-color: #383838;
}

.form-control.is-invalid {
    border-color: #e94444;
}

.form-control.is-invalid:focus {
    border-color: #e94444;
}

.invalid-feedback {
    display: block;
}
</style>