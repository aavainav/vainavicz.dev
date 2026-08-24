type ModelKeys<TAttributes> = {
    readonly [key in keyof TAttributes]: TAttributes[key] extends ChildModelAttribute ? key : never;
}[keyof TAttributes];

export type ChildModelAttribute = undefined | IModel | IModel[];

/** Maps a model attributes for a parent model. */
export type ModelMap<TAttributes> = Pick<TAttributes, ModelKeys<TAttributes>>;

/** A set of errors for a model keyed by the model's property containing the error. */
export type ModelErrors<TAttributes> = {
    readonly [key in keyof TAttributes]?: string;
}

/** Defines the attributes for a model. */
export interface IModelAttributes {
    readonly id: string;
    readonly revision?: number;
}

/** The result of validating a model */
export interface IValidationResult<TModel> {
    readonly isValid: boolean;
    readonly model: TModel;
}

/** Defines a model object. */
export interface IModel<TAttributes extends IModelAttributes = IModelAttributes> {
    readonly id: string;
    readonly revision: number;
    readonly errors: ModelErrors<TAttributes>;

    clearError(attribute: keyof TAttributes): this;
    clearErrors(): this;
    hasError(attribute?: keyof TAttributes): boolean;
    isNew(): boolean;
    setErrorMessage(attribute: keyof TAttributes, message: string): this;
    setRevision(revision: number): this;
    validate(attribute?: keyof TAttributes): IValidationResult<this>;
};

/** Handles model validation. */
export interface IModelValidation<TAttributes extends IModelAttributes, TModel extends IModel<TAttributes>> {
    validateAttribute(model: TModel, attribute: keyof TAttributes): TModel;
    validateModel(model: TModel): TModel;
}

interface IModelValidator<TAttributes extends IModelAttributes, TModel extends IModel<TAttributes>> {
    validate(model: TModel, attribute?: keyof TAttributes): IValidationResult<TModel>;
}

/** Base class for a Model object. */
export abstract class Model<TAttributes extends IModelAttributes = IModelAttributes> implements IModel<TAttributes> {
    private static validatorCache = new WeakMap<Function, IModelValidator<any, any>>();

    private readonly _errors: ModelErrors<TAttributes>;
    private readonly _revision: number;

    constructor(id = "", revision = 1, errors: ModelErrors<TAttributes> = {}) {
        (this as { id: string }).id = id;
        this._revision = revision;
        this._errors = errors;
    }

    readonly id!: string;

    get errors(): ModelErrors<TAttributes> {
        return this._errors;
    }

    get revision(): number {
        return this._revision;
    }

    validate(attribute?: keyof TAttributes): IValidationResult<this> {
        const validator = this.getValidator();
        return validator.validate(this, attribute);
    }

    clearError(attribute: keyof TAttributes): this {
        if (!(attribute in this._errors)) {
            return this;
        }

        const { [attribute]: _removed, ...errors } = this._errors;
        return this.clone({ _errors: <ModelErrors<TAttributes>>errors });
    }

    clearErrors(): this {
        const cleared = Object.keys(this._errors).length === 0 ? this : this.clone({ _errors: {} });
        return cleared.clearChildErrors();
    }

    hasError(attribute?: keyof TAttributes): boolean {
        return attribute
            ? !!this.errors[attribute] || this.hasChildError(attribute)
            : Object.keys(this.errors).length > 0 || this.hasChildError();
    }

    isNew(): boolean {
        return !this.id;
    }

    /** Manually set an error message for the model. */
    setErrorMessage(attribute: keyof TAttributes, message: string): this {
        if (!message) {
            return this.clearError(attribute);
        }

        return this.clone({ _errors: { ...this._errors, [attribute]: message } });
    }

    setRevision(revision: number): this {
        return revision === this._revision ? this : this.clone({ _revision: revision });
    }

    /** Returns a validation object responsible for validating the current model. */
    protected abstract getValidation(): IModelValidation<TAttributes, this>;

    /**
     * Returns a map of children for the current model; this is used when evaluating the state of the current model.
     * If a model has children and implements this function then it does not have to be concerned with clearing errors for
     * a child or checking if any children have errors.
     */
    protected getChildren(): ModelMap<TAttributes> {
        return <ModelMap<TAttributes>>{};
    }

    /** Creates a shallow copy of this instance with the given field overrides, preserving the prototype (and therefore all class methods/getters). */
    protected clone(overrides: Record<string, unknown>): this {
        return Object.assign(Object.create(Object.getPrototypeOf(this)), this, overrides);
    }

    private getValidator(): IModelValidator<TAttributes, this> {
        const ctor = this.constructor;
        let validator = Model.validatorCache.get(ctor);

        if (!validator) {
            const validation = this.getValidation();
            validator = {
                validate: (model: this, attribute?: keyof TAttributes) => {
                    if (attribute) {
                        let next = model.clearError(attribute);
                        next = validation.validateAttribute(next, attribute);

                        if (next.isChildModel(attribute)) {
                            next = next.validateChild(attribute);
                        }

                        return { isValid: !next.hasError(attribute), model: next };
                    }

                    let next = model.clearErrors();
                    next = next.validateChildren();
                    next = validation.validateModel(next);

                    return { isValid: !next.hasError(), model: next };
                }
            };

            Model.validatorCache.set(ctor, validator);
        }

        return validator as IModelValidator<TAttributes, this>;
    }

    private clearChildErrors(): this {
        return this.mapChildren(child => child.clearErrors());
    }

    private isChildModel(attribute: keyof TAttributes): boolean {
        const map = this.getChildren();
        return map.hasOwnProperty(attribute);
    }

    private getChild(attribute: keyof TAttributes): ChildModelAttribute {
        return (<any>this.getChildren())[attribute];
    }

    private hasChildError(attribute?: keyof TAttributes): boolean {
        let hasError = false;

        const check = (child: IModel) => hasError = hasError || child.hasError();

        if (attribute) {
            const child = this.getChild(attribute);
            this.forEachChild(check, child);
        }
        else {
            this.forEachChild(check);
        }

        return hasError;
    }

    private validateChild(attribute: keyof TAttributes): this {
        return this.mapChild(attribute, child => child.validate().model);
    }

    private validateChildren(): this {
        return this.mapChildren(child => child.validate().model);
    }

    private forEachChild(callback: (child: IModel) => void, child?: ChildModelAttribute): void {
        const iterate = (value?: ChildModelAttribute) => {
            if (!value) {
                return;
            }

            if (Array.isArray(value)) {
                value.forEach(callback);
            }
            else {
                callback(value);
            }
        };

        if (child) {
            iterate(child);
        }
        else {
            const children = this.getChildren();
            Object.keys(children).forEach(key => iterate((<any>children)[key]));
        }
    }

    private mapChild(attribute: keyof TAttributes, transform: (child: IModel) => IModel): this {
        const child = this.getChild(attribute);

        if (!child) {
            return this;
        }

        const mapped = Array.isArray(child) ? child.map(transform) : transform(child);
        const children = { ...this.getChildren(), [attribute]: mapped };

        return this.clone(children);
    }

    private mapChildren(transform: (child: IModel) => IModel): this {
        const children = this.getChildren();
        const keys = Object.keys(children) as (keyof TAttributes)[];

        if (keys.length === 0) {
            return this;
        }

        const mapped: any = {};
        let changed = false;

        for (const key of keys) {
            const value = (<any>children)[key];
            const next = Array.isArray(value) ? value.map(transform) : (value ? transform(value) : value);
            mapped[key] = next;
            changed = changed || next !== value;
        }

        return changed ? this.clone(mapped) : this;
    }
}