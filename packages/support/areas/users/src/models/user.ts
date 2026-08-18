import * as zod from "zod";
import { IAdditionalInfo, IAgency, IRole, UserStatus } from "@api/ethos";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IUser {
    readonly id: string;
    readonly additionalInfo: IAdditionalInfo;
    readonly agencies: Array<IAgency>;
    readonly badgeId: string;
    readonly disabled: boolean;
    readonly email: string;
    readonly externalUserId: string;
    readonly firstName: string;
    readonly fullName: string;
    readonly lastName: string;
    readonly middleName?: string;
    readonly officerId: string;
    readonly phone: string;
    readonly roles: Array<IRole>;
    readonly suffix?: string;
    readonly status: UserStatus;
    readonly userName: string;
}

export interface ICreateUserOptions {
    id?: string;
    additionalInfo: IAdditionalInfo;
    agencies: Array<IAgency>;
    badgeId: string;
    disabled: boolean;
    email: string;
    externalUserId: string;
    firstName: string;
    fullName: string;
    lastName: string;
    middleName?: string;
    officerId: string;
    phone: string;
    roles: Array<IRole>;
    suffix?: string;
    status: UserStatus;
    userName: string;
}

export interface IUserModel extends IModel<IUser>, IUser {
    additionalInfo: IAdditionalInfo;
    agencies: Array<IAgency>;
    badgeId: string;
    disabled: boolean;
    email: string;
    externalUserId: string;
    firstName: string;
    fullName: string;
    lastName: string;
    middleName?: string;
    officerId: string;
    phone: string;
    roles: Array<IRole>;
    suffix?: string;
    status: UserStatus;
    userName: string;

    getSnapshot(): IUser;
}

export class UserModel extends Model<IUser> implements IUserModel {
    additionalInfo: IAdditionalInfo;
    agencies: Array<IAgency>;
    badgeId: string;
    disabled: boolean;
    email: string;
    externalUserId: string;
    firstName: string;
    fullName: string;
    lastName: string;
    middleName?: string;
    officerId: string;
    phone: string;
    roles: Array<IRole>;
    suffix?: string;
    status: UserStatus;
    userName: string;

    constructor(options: ICreateUserOptions) {
        super(options.id);

        this.additionalInfo = options.additionalInfo;
        this.agencies = options.agencies;
        this.badgeId = options.badgeId;
        this.disabled = options.disabled;
        this.email = options.email;
        this.externalUserId = options.externalUserId;
        this.firstName = options.firstName;
        this.fullName = options.fullName;
        this.lastName = options.lastName;
        this.middleName = options.middleName;
        this.officerId = options.officerId;
        this.phone = options.phone;
        this.roles = options.roles;
        this.suffix = options.suffix;
        this.status = options.status;
        this.userName = options.userName;
    }

    public getSnapshot(): IUser {
        return {
            id: this.id,
            additionalInfo: this.additionalInfo,
            agencies: this.agencies,
            badgeId: this.badgeId,
            disabled: this.disabled,
            email: this.email,
            externalUserId: this.externalUserId,
            firstName: this.firstName,
            fullName: this.fullName,
            lastName: this.lastName,
            middleName: this.middleName,
            officerId: this.officerId,
            phone: this.phone,
            roles: this.roles,
            suffix: this.suffix,
            status: this.status,
            userName: this.userName
        };
    }

    /** Gets a copy of the current instance of the user model. */
    public copy(changes?: Partial<UserModel>): UserModel {
        return UserModel.create({
            ...this,
            ...changes
        });
    }

    static create(options?: ICreateUserOptions): UserModel {
        return new UserModel({
            id: crypto.randomUUID(),
            // TODO: look into adding these additional info fields?
            additionalInfo: options?.additionalInfo || { 
                hasStateLevelAccess: false,
                hideHistoricNCICResponses: true,
                isNotifyNewReleased: false,
                subscribeToNotificationEmails: true
            },
            agencies: options?.agencies || [],
            badgeId: options?.badgeId || "",
            disabled: options?.disabled || false,
            email: options?.email || "",
            externalUserId: options?.externalUserId || "",
            firstName: options?.firstName || "",
            fullName: options?.fullName || "",
            lastName: options?.lastName || "",
            middleName: options?.middleName,
            officerId: options?.officerId || "",
            phone: options?.phone || "",
            roles: options?.roles || [],
            suffix: options?.suffix,
            status: options?.status || UserStatus.enabled,
            userName: options?.userName || ""
        });
    }

    protected getValidation(): IModelValidation<IUser, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            firstName: zod.string().min(1, "The user's first name is required."),
            lastName: zod.string().min(1, "The user's last name is required.")
        }));
    }
}