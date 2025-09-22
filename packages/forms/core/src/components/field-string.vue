<template>
    <FieldContainer :fieldModel="props.fieldModel">
        <label class="form-label" :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
        <input 
            :id="props.fieldModel?.id"
            class="form-control border-start-0 border-top-0 border-end-0 border-3 fw-bold rounded-0"
            :class="{
                'is-invalid': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Error,
                'is-invalid is-warning': formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)[0]?.severity === RuleViolationSeverity.Warning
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
        <div 
            v-for="(violation, index) in formStore.getRulesManager?.getViolationsByFieldId(props.fieldModel!.id)"
            :key="index"
            class="invalid-feedback"
            :class="{ 
                'is-warning': violation.severity === RuleViolationSeverity.Warning,
            }">
            {{ violation.message }}
        </div>
    </FieldContainer>
</template>

<script setup lang="ts">
// @name FieldString
import { useRouter } from "vue-router";
import { onBeforeMount } from "vue";
import FieldContainer from "./field-container.vue"; 
import FieldModel, { FieldType } from "../models/field";
import { RuleViolationSeverity } from "../models/validation/rule-violation";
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

.form-control.is-invalid, .form-control.is-invalid:focus {
    border-color: #e94444;
}

.form-control.is-warning {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23ffc107' viewBox='0 0 16 16'%3e%3cpath d='M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z'/%3e%3cpath d='M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z'/%3e%3c/svg%3e");
}

.form-control.is-warning, .form-control.is-warning:focus {
    border-color: #ffc107;
}

.invalid-feedback {
    display: block;
}

.invalid-feedback.is-warning {
    color: #856404;
}
</style>