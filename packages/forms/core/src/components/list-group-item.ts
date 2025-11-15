import { defineComponent, h, ref, watchEffect } from "vue";
import { hook, IListener } from "../utilities/listeners";

export default defineComponent({
    inheritAttrs: false,
    props: {
        active: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        href: { type: String },
        preventDefault: { type: Boolean, default: false },
    },
    setup: (props, context) => {
        const classObj = ref<any[]>([]);
        
        const onClick = hook(<IListener>context.attrs.onClick, (next: Function, event: Event) => {
            if (props.preventDefault) {
                event.preventDefault();
            }

            next();
        });

        watchEffect(() => classObj.value = Array.isArray(context.attrs.class) 
            ? <any[]>context.attrs.class
            : context.attrs.class ? [context.attrs.class] : []);

        return () => h(props.href ? "a" : "div", {
            ...context.attrs, 
            href: props.href,
            class: [...classObj.value, "list-group-item", {
                "active": props.active,
                "disabled": props.disabled,
                "list-group-item-action": !!props.href || typeof onClick === "function",
            }],
            onClick
        }, 
        context.slots);
    }
});