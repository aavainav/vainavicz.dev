<template>
    <div class="mb-2">
        <label class="form-label" :for="props.fieldModel?.id">{{ props.fieldModel?.label }}</label>
        <input 
            :id="props.fieldModel?.id"
            class="form-control border-start-0 border-top-0 border-end-0 border-3 fw-bold rounded-0"
            :class="{
                'is-invalid': formStore.getRulesManager?.hasViolations(props.fieldModel!),
            }"
            :value="props.fieldModel?.value"
            @input="(e: Event) => {
                if (props.fieldModel) {
                    formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value);
                }
            }"
            placeholder=""
            
        />
        <div v-for="value in formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)" class="invalid-feedback">{{ value.message }}</div>
    </div>
</template>

<script setup lang="ts">
// @name FieldString
import { useRouter } from "vue-router";
import { onBeforeMount } from "vue";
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
        ifUndefined(props.fieldModel, `field-string ${props.fieldModel?.name} component requires a field model prop.`);
        validateFieldType(props.fieldModel, FieldType.String);
    } catch (error) {
        console.error("Validation error:", error);
        // TODO: The url changes but the component does not reload. Fix this.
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