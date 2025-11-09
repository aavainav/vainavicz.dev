<template>
    <div ref="root" class="modal fade" tabindex="-1" :style="getCustomModalStyle()">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" :class="getCustomModalClass()">
            <span tabindex="0"></span>
            <div class="modal-content rounded-0 border-dark">
                <header class="modal-header">
                    <h5 class="modal-title">{{ title }}</h5>
                    <button v-if="isCloseVisible()" type="button" class="btn-close" aria-label="Close" @click="invokeClose()"></button>
                </header>
                <div class="modal-body">
                    <slot></slot>
                </div>
                <footer v-if="actions && actions.length" class="modal-footer">
                    <button v-for="(action, index) in actions" :key="index" :class="getActionClass(action)" :disabled="pendingAction" @click="invokeAction(action)" type="button">
                        <template v-if="isAsyncAction(action)">
                            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            <span class="visually-hidden">Waiting...</span>
                        </template>
                        {{ action.title }}
                    </button>
                </footer>
            </div>
            <span tabindex="0"></span>
        </div>
    </div>
</template>

<script src="./modal"></script>