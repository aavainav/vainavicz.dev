export interface IFormData {
    id: string;
    name: string;
    description: string;
    data: { [key: string]: any };
    createdDate: Date;
};