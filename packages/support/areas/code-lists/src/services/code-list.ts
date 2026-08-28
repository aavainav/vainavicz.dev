import { ICodeList } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ISessionService } from "@support/workbench";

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
    /** Sets the code list for the current state. */
    setCodeList: (codeList: CodeListModel) => void;
}

@Singleton
export class CodeListService implements ICodeListManager, ICodeListService {
    private readonly codeLists: Map<number, ICodeList> = new Map<number, ICodeList>();
    private readonly _codeList: CodeListModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @ISessionService private readonly sessionService: ISessionService) {

            this.sessionService.onSessionChanged(() => {
                if (!this.sessionService.currentSession) {
                    this.codeLists.clear();
                }
            });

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

        // TODO: If we get here, just return an empty model so the page loads. See if there is a better way.
        return CodeListModel.create();
    }

    async getCodeLists(): Promise<Array<ICodeList>> {
        if (this.codeLists.size > 0) {
            return [...this.codeLists.values()];
        }

        const response = await this.clientService.getCodeLists();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching code lists: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const codeLists = response.result;
        this.registerCodeLists(codeLists);

        return [...this.codeLists.values()];
    }

    registerCodeLists(codeLists: Array<ICodeList>) {
        codeLists.forEach(codeList => {
            this.codeLists.set(codeList.id, codeList);
        });
    }

    setCodeList(codeList: CodeListModel) {
        (<Mutable<CodeListModel>>this._codeList) = codeList;
    }

    private createModel(codeList: ICodeList): void {
        (<Mutable<CodeListModel>>this._codeList) = CodeListModel.create({ 

        });
    }
}