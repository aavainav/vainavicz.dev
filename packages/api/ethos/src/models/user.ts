import { IAgency } from "./agency";

/** Defines the model of a user. */
export interface IUser {
    readonly additionalInfo: { 
        readonly isNotifyNewReleased: boolean;
        readonly subscribeToNotificationEmails: boolean;
    };
    readonly agency: IAgency;
    readonly disabled: boolean;
    readonly email: string;
    readonly externalUserId: string;
    readonly firstName: string;
    readonly fullName: string;
    readonly id: number;
    readonly lastName: string;
    readonly officerId: string;
    readonly phone: string;
    readonly userName: string;
}