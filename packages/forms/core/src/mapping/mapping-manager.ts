import { IForm } from "../models/form";
import { IFormData } from "./form-data";

export interface IMappingManager {
    map(form: IForm): IFormData
}

export default class MappingManager implements IMappingManager {
    map(form: IForm): IFormData {
        throw new Error("Method not implemented.");
    }
}