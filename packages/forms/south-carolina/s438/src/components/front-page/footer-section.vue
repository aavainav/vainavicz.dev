<template>
    <f-section>
        <div class="row border border-dark border-bottom-0 p-3 g-0">
            <p class="text-uppercase">
                Present this summons to the trial court shown above <br />
                be sure you understand from the arresting officer the exact time <br />
                and before whom you are to appear. If this ticket is written for a <br />
                traffic violation and you forfeit bail, plead guilty or <br />
                nolo contendere, or are convicted after a trial, this violation will be <br />
                placed against your driving record, or forwarded to your home <br />
                state. Points for out of state violator will be assessed by your <br />
                home state licensing authority and may differ from state to state <br />
                failure to comply with the terms of this summons may result in <br />
                the suspension of your driver's license by your home state. You are <br />
                required by law to appear in court for certain offenses.
            </p>
            <p class="text-uppercase m-0">See important information on the reverse side of this ticket.</p>
        </div>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="ticketNumber.label" name="ticketNumberLabel" :label-for="ticketNumber.id" :border-edges="['left', 'top']">
                <f-field-input :id="ticketNumber.id" :name="ticketNumber.name" v-model:value="ticketNumber.value" :disabled="ticketNumber.getIsEnabled()" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { FooterSectionModel } from "../../models/front-page/footer-section";

interface IFooterSectionProps {
    section: FooterSectionModel;
}

const props = defineProps<IFooterSectionProps>();
const ticketNumber = props.section.getTicketNumber();
</script>

<style scoped>
p {
    font-size: 0.65rem;
}
</style>