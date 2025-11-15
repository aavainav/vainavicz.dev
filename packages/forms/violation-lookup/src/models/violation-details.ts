export enum ViolationCategory {
    equipment = "equipment",
    parking = "parking",
    speeding = "speeding",
    traffic = "traffic",
    other = "other"
}

export interface IViolationDetail {
    readonly code: string;
    readonly description: string;
    readonly category: string;
    readonly fineAmount: number;
    readonly points: number;
    readonly statute: string;
}