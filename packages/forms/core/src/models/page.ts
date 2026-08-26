import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { SectionDefinition } from "./section-definition";
import { SectionModel } from "./section";
import { withChanges } from "../utils/clone";
import { Dropzone } from "./import/dropzone";

export type PageModelConstructor<T extends PageModel> = new () => T;

export interface IPage extends IEntity<Definition> {
    readonly name: string;
    readonly description?: string;

    readonly dropzones: ReadonlyMap<string, Dropzone>;
}

export interface IPageModel extends IPage {
    initialize(): Promise<this>;
    get<TSection>(sectionDefinition: SectionDefinition): TSection;
    getDropzone<TDropzone extends Dropzone>(dropzoneId: string): TDropzone;
    getDropzones(): Array<Dropzone>;
    getFields<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField>;
    setDropzone<TDropzone extends Dropzone>(dropzoneId: string, dropzone: TDropzone): this;
    setName(name: string): this;
}

/** Represents a model for a page, extending `Entity` with a section definition. */
export class PageModel extends Entity<SectionDefinition> implements IPageModel {
    public readonly name: string;
    public readonly description?: string;

    public readonly dropzones: ReadonlyMap<string, Dropzone> = new Map<string, Dropzone>();

    public async initialize(): Promise<this> {
        // Initialization logic if needed
        return this;
    }

    public get<TSection>(sectionDefinition: SectionDefinition): TSection {
        return super.get<TSection>(sectionDefinition);
    }

    public getDropzone<TDropzone extends Dropzone>(name: string): TDropzone {
        if (!name) {
            throw new Error(`A dropzone name must be provided when fetching a dropzone from page ${name}.`);
        }

        const dropzone = this.dropzones.get(name) as TDropzone;
        if (!dropzone) {
            throw new Error(`Dropzone with name ${name} must be registered before accessing.`);
        }

        return dropzone;
    }

    public getDropzones(): Array<Dropzone> {
        return Array.from(this.dropzones.values());
    }

    public getFields<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField> {
        return this.getFieldsInPage<TField>(fieldDefinition);
    }

    public setDropzone<TDropzone extends Dropzone>(name: string, dropzone: TDropzone): this {
        const dropzones = new Map(this.dropzones).set(name, dropzone);
        return withChanges(this, { dropzones });
    }

    public setName(name: string): this {
        return withChanges(this, { name });
    }

    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }

    private getFieldsInPage<TField>(fieldDefinition: FieldDefinition<FieldModel<TValueType>>): Array<TField> {
        const fields: Array<TField> = [];

        const section = this.get<SectionModel>(fieldDefinition.getSectionDefinition());
        if (section) {
            fields.push(section.get<TField>(fieldDefinition));
        }
        return fields;
    }
}
