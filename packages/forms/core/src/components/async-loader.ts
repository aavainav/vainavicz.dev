import { defineComponent, h, ref, PropType } from "vue";
import FLoadingIndicator from "./loading-indicator";

export interface IAsyncOperation<TReturn = any> {
    (): Promise<TReturn>;
}

export interface IAsyncLoaderController {
    /** True if the wrapper is currently loading. */
    readonly isLoading: boolean;
    /** Forces the async wrapper to reload and execute the async operation. */
    reload(): void;
}

/** 
 * A vue component that will execute an async operation and pass the results as the 
 * props to the slotted component (when inject is true); for example, consider an item-list 
 * component that has a single prop called items and where the loadItems operation returns a 
 * result with a single property called items:
 * 
 * function loadItems(): Promise<{ items: string[] }> { ... }
 * 
 * <c-async-loader :op="loadItems">
 *     <item-list></item-list>
 * </c-async-loader>
 * 
 * When the operation completes, the slot will be rendered and the 'items' prop will be injected
 * as the result of the operation.
 * 
 * When manually handling the slot, set 'inject' to false to prevent the async loader from injecting
 * the result as a prop and instead handle it inside the slot function. 
 * 
 * defineComponent({
 *     setup: () => () => h(AsyncLoader, { inject: false }, {
 *         default: props => ...
 *     })
 * })
 * 
 * In the above, you would access the items via the props.items property passed into the default slot.
 * 
 * By default the component will cache the result of the async operation for use whenever the component
 * is re-rendered. To turn this behavior off set 'disableCache' to true.
 */
export default defineComponent({
    name: "FAsyncLoader",
    emits: ["initialized"],
    props: {
        disableCache: { type: Boolean, default: false },
        inject: { type: Boolean, default: true },
        op: { type: Function as PropType<IAsyncOperation>, required: true }
    },
    setup: (props, context) => {
        const isLoaded = ref(false);
        const isLoading = ref(false);
        let refresh = false;
        let result: any;

        function load(): void {
            // TODO: handle catch
            isLoaded.value = false;
            isLoading.value = true;
            // Add a 3-second delay before resolving the operation
            setTimeout(() => {
                props.op().then(r => result = r).finally(() => {
                    isLoaded.value = true;
                    isLoading.value = false;
                });
            }, 1000);
        }

        const controller: IAsyncLoaderController = {
            get isLoading(): boolean {
                return isLoading.value;
            },
            reload: () => load()
        }

        context.emit("initialized", controller);

        load();

        return () => {
            if (refresh) {
                load();
                refresh = false;
            } 

            if (isLoaded.value) {
                if (!context.slots.default) {
                    throw new Error("Async loader expected a default slot.");
                }

                const children = context.slots.default(result);
                if (props.inject) {
                    if (children.length !== 1) {
                        throw new Error("Async loading expected a single slot when injecting props.");
                    }

                    // merge the result into the props for the component
                    children[0].props = children[0].props && { ...children[0].props, ...result } || result;
                }

                refresh = props.disableCache;
                return children.length === 1 ? children[0] : children;
            }
    
            if (isLoading.value) {
                return context.slots.loading && context.slots.loading() || h(FLoadingIndicator);
            }
    
            // TODO: support a named slot for an empty unloaded component
            return h("div");
        };
    }
});