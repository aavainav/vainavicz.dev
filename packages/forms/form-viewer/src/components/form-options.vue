<template>
    <div class="position-fixed bottom-0 end-0 m-4 dropup">
      <button
        class="btn bg-white shadow rounded-circle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i class="bi bi-plus"></i>
      </button>
      <!-- TODO: Make options dynamic -->
      <ul class="dropdown-menu">
        <li>
            <a class="dropdown-item" data-bs-target="#offcanvasExample" data-bs-toggle="offcanvas" href="#offcanvasExample" role="button" aria-controls="offcanvasExample">
              View Form JSON
            </a>
        </li>
        <li v-for="(action, index) in formOptionActions" :key="index">
          <a class="dropdown-item" :href="action.href" @click="action.onClick && action.onClick()">{{ action.label }}</a>
        </li>
      </ul>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { Dropdown } from "bootstrap";
import { IFormOptionAction } from "../models/form-options";

interface IFormOptionProps {
  formOptionActions: Array<IFormOptionAction>;
}

defineProps<IFormOptionProps>();

onMounted(() => {
    const dropdownTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="dropdown"]'));
    dropdownTriggerList.forEach((el) => {
        new Dropdown(el, { placement: 'top-end' });
    });
});
</script>