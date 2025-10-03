export interface IDemoForm {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly [key: string]: unknown;
}

export interface IDemoFormAttributes extends Omit<IDemoForm, "id" | "revision"> {
}

export interface IDemoFormModelAttributes extends IDemoForm {
}

export interface IDemoFormModel extends IDemoForm {
    [key: string]: unknown;
}

export class DemoFormModel implements IDemoForm {
    public id: string;
    public name: string;
    public description?: string;
    readonly [key: string]: unknown;
    
    constructor(form: IDemoForm) {
        this.id = form.id;
        this.name = form.name;
        this.description = form.description;
    }
}