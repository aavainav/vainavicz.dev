export interface IFormOptionAction {
    label: string;
    href?: string;
    onClick?: () => void;
    [key: string]: any;
}