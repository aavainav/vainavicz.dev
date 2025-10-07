export interface IComponentDemo {
    readonly id: string;
    readonly name: string;
    readonly description?: string;

    // Example fields to demonstrate form components
    readonly inputField1?: string;
    readonly inputField2?: string;
    readonly inputField3?: string;
    readonly inputField4?: string;
    readonly inputField5?: string;
}

export interface IComponentDemoAttributes extends Omit<IComponentDemo, "id" | "revision"> {
}

export interface IComponentDemoModelAttributes extends IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {
    inputField1?: string;
    inputField2?: string;
    inputField3?: string;
    inputField4?: string;
    inputField5?: string;
}

export class ComponentDemoModel implements IComponentDemo {
    public id: string;
    public name: string;
    public description?: string;

    public inputField1?: string;
    public inputField2?: string;
    public inputField3?: string;
    public inputField4?: string;
    public inputField5?: string;

    constructor(model: IComponentDemoModel) {
        this.id = model.id;
        this.name = model.name;
        this.description = model.description;
        
        this.inputField1 = model.inputField1;
        this.inputField2 = model.inputField2;
        this.inputField3 = model.inputField3;
        this.inputField4 = model.inputField4;
        this.inputField5 = model.inputField5;
    }
}