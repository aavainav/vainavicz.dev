import { IEntity } from "./entity";

export interface IDefinition {
    readonly id: string;
    readonly name: string;
    readonly valueType: IEntity<Definition>;
    readonly parent?: IDefinition;

    readonly children: IDefinition[];
}

/**
 * Represents an abstract base class for defining hierarchical entities with unique identifiers, names, and optional parent-child relationships.
 * 
 * The `Definition` class provides a foundation for creating structured entities that can be organized in a hierarchy. 
 * It includes properties for managing unique identifiers, names, value types, and parent-child relationships. 
 * Subclasses must implement the `createNew` method to define specific behavior for creating new instances.
 * 
 * @template T - The type of the entity associated with the definition.
 * 
 * @implements IDefinition
 */
export abstract class Definition implements IDefinition {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: IEntity<Definition>;
    public readonly parent?: IDefinition;

    public children: IDefinition[] = [];

    /**
     * Creates an instance of a definition with a unique identifier, a name, and an optional parent definition.
     *
     * @param name - The name of the definition.
     * @param parent - An optional parent definition to establish a hierarchical relationship.
     */
    constructor(name: string, parent?: IDefinition) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.parent = parent;
    }

    /**
     * Retrieves the child definitions associated with this instance.
     *
     * @returns An array of child definitions (`IDefinition[]`).
     */
    public getChildren(): IDefinition[] {
        return this.children;
    }

    /**
     * Creates a new instance of the entity associated with this definition.
     *
     * This method is intended to be overridden by subclasses to provide specific
     * logic for creating new instances of the entity. By default, it throws an
     * error indicating that the method is not implemented.
     *
     * @param {IEntity<Definition>} parent - The parent entity for the new instance.
     * @returns A new instance of the entity associated with this definition.
     * @throws {Error} If the method is not implemented in a subclass.
     */
    public abstract createNew(parent: IEntity<Definition>): Object;

    /**
     * Registers a child definition by adding it to the list of children.
     *
     * @param child - The child definition to be registered.
     */
    protected registerChild(child: IDefinition): void {
        this.children.push(child);
    }
}