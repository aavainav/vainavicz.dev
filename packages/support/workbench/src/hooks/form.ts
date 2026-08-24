import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useService } from "@common/react";

import {
    IEditableSaveForm,
    IEditableSaveFormOptions,
    IEditableSubmitForm,
    IEditableSubmitFormOptions,
    IFormService
} from "../services/form";

const emptySubscribe = () => () => {};

export interface IUseEditableFormResult<TData extends object, TResult> {
    readonly form: IEditableSaveForm<TData, TResult>;
    readonly data: TData;
}

/** Creates and subscribes to an editable save form. */
export function useEditableForm<TData extends object, TResult>(createOptions: () => IEditableSaveFormOptions<TData, TResult>): IUseEditableFormResult<TData, TResult> {
    const formService = useService<IFormService>(IFormService);

    const formServiceRef = useRef(formService);
    formServiceRef.current = formService;

    const createOptionsRef = useRef(createOptions);
    createOptionsRef.current = createOptions;

    const [form, setForm] = useState<IEditableSaveForm<TData, TResult>>();

    useLayoutEffect(() => {
        const instance = formServiceRef.current.createEditableForm(createOptionsRef.current());
        setForm(instance);

        return () => instance.dispose();
    }, []);

    const snapshot = useSyncExternalStore(
        form?.subscribe ?? emptySubscribe,
        () => form?.getSnapshot()
    );

    const data = snapshot?.data as TData | undefined;

    return <IUseEditableFormResult<TData, TResult>>{ form, data };
}

export interface IUseSubmitFormResult<TData extends object> {
    readonly form: IEditableSubmitForm<TData>;
    readonly data: TData;
}

/** Creates and subscribes to an editable submit form. */
export function useSubmitForm<TData extends object>(createOptions: () => IEditableSubmitFormOptions<TData>): IUseSubmitFormResult<TData> {
    const formService = useService<IFormService>(IFormService);

    const createOptionsRef = useRef(createOptions);
    createOptionsRef.current = createOptions;

    const [form, setForm] = useState<IEditableSubmitForm<TData>>();

    useLayoutEffect(() => {
        const instance = formService.createSubmitForm(createOptionsRef.current());
        setForm(instance);

        return () => instance.dispose();
    }, [formService]);

    const snapshot = useSyncExternalStore(
        form?.subscribe ?? emptySubscribe,
        () => form?.getSnapshot()
    );

    const data = snapshot?.data as TData | undefined;

    return <IUseSubmitFormResult<TData>>{ form, data };
}