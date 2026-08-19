import { ICodeList } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService } from "@support/workbench";

import { CodeListModel } from "../models";

export type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const ICodeListManager = createService<ICodeListManager>("area-code-list-manager");
export const ICodeListService = createService<ICodeListService>("area-code-list-service");

export interface ICodeListManager {
    /** Registers the collection of code lists with the code list service. */
    registerCodeLists: (codeLists: Array<ICodeList>) => void;
}

export interface ICodeListService {
    /** Gets the current code list model. */
    readonly codeList: CodeListModel;
    /** Gets the code list from the provided id. */
    getCodeList: (codeListId: number) => Promise<CodeListModel>;
    /** Gets the full collection of code lists. */
    getCodeLists: () => Promise<Array<ICodeList>>;
    /** Saves the updated and/or new code list. */
    saveCodeList: (codeList: ICodeList) => Promise<boolean>;
    /** Sets the code list for the current state. */
    setCodeList: (codeList: CodeListModel) => void;
}

@Singleton
export class CodeListService implements ICodeListManager, ICodeListService {
    private readonly codeLists: Map<number, ICodeList> = new Map<number, ICodeList>();
    private readonly _codeList: CodeListModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService) {
    }

    get codeList(): CodeListModel {
        return this._codeList;
    }

    async getCodeList(codeListId: number): Promise<CodeListModel> {
        if (this._codeList) return this._codeList;

        const cachedCodeList = this.codeLists.get(codeListId);
        if (cachedCodeList) {
            this.createModel(cachedCodeList);
            return this._codeList;
        }

        const user = response.result;
        this.users.set(userId, user);

        this.createModel(user);

        return this._user;
    }

    async getCodeLists(): Promise<Array<IUser>> {
        const response = await this.clientService.getUsers();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching users: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const users = response.result;
        users.forEach(user => this.users.set(user.id, user));

        return users;
    }

    registerCodeLists(codeLists: Array<ICodeList>) {
        codeLists.forEach(codeList => {
            this.codeLists.set(codeList.id, codeList);
        });
    }

    async saveCodeList(user: IUser): Promise<boolean> {
        const response = await this.clientService.saveUser({
            user: user,
            sendEthosTemporaryPassword: false
        });

        return response.success;
    }

    setCodeList(user: UserModel) {
        (<Mutable<UserModel>>this._user) = user;
    }

    private createModel(user: IUser): void {
        (<Mutable<UserModel>>this._user) = UserModel.create({ 
            additionalInfo: user.additionalInfo,
            agencies: user.agencies,
            badgeId: user.badgeId,
            disabled: user.disabled,
            email: user.email,
            externalUserId: user.externalUserId,
            firstName: user.firstName,
            fullName: user.fullName,
            lastName: user.lastName,
            officerId: user.officerId,
            phone: user.phone,
            roles: user.roles,
            status: user.status,
            userName: user.userName
        });
    }
}