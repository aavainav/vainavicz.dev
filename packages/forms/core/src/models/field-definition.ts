import { IDefinition, Definition } from "./definition";
import { FieldModel, FieldModelConstructor } from "./field";
import { PageModel } from "./page";
import { PageDefinition } from "./page-definition";
import { SectionModel } from "./section";
import { SectionDefinition } from "./section-definition";

export type TValueType = string | number | boolean | string[] | number[] | boolean[] | any;

export interface IFieldDefinition extends IDefinition {
    readonly label: string;
    readonly isDeprecated?: boolean;

    getSectionDefinition(): SectionDefinition<SectionModel>;
    getPageDefinition(): PageDefinition<PageModel>;
    createNew(): FieldModel<TValueType>;
}

/** Represents the definition of a field within a section. */
export class FieldDefinition<TField extends FieldModel<TValueType>> extends Definition implements IFieldDefinition {
    public readonly label: string;
    public readonly isDeprecated: boolean = false;

    constructor(
        name: string,
        label: string,
        sectionDefinition: SectionDefinition<SectionModel>,
        private readonly ctor: FieldModelConstructor<TField>) {
        super(
            name,
            sectionDefinition
        );

        this.label = label;
        sectionDefinition.registerField(this);
    }

    public getSectionDefinition(): SectionDefinition<SectionModel> {
        return this.parent as SectionDefinition<SectionModel>;
    }

    public getPageDefinition(): PageDefinition<PageModel> {
        return this.getSectionDefinition().getPageDefinition();
    }

    public createNew(): TField {
        return new this.ctor({ name: this.name, label: this.label, value: "" });
    }
}
