export interface IAttachment {
    readonly attachmentData: string;
    readonly attachmentId: string;
    readonly attachmentStatus: string;
    readonly fileName: string;
    readonly forceSync: boolean;
    readonly formUniqueIdentifier: string;
    readonly host: string;
    readonly isCompressed: boolean;
    readonly source: string;
}