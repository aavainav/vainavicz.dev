import { IAgency } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ISessionService } from "@support/workbench";

import { AgencyModel } from "../models";

export type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const IAgencyService = createService<IAgencyService>("area-agency-service");

export interface IAgencyService {
    /** Gets the current code list model. */
    readonly agency: AgencyModel;
    /** Add an agency. */
    addAgency: (agency: IAgency) => Promise<IAddAgencyResult>;
    /** Gets the agency details from the provided agency ori. */
    getAgency: (agencyOri: string) => Promise<AgencyModel>;
    /** Gets the full collection of agencies. */
    getAgencies: () => Promise<Array<IAgency>>;
    /** Sets the code list for the current state. */
    setAgency: (codeList: AgencyModel) => void;
}

/** Defines the result of attempting to add an agency to the ethos system. */
export interface IAddAgencyResult {
    readonly success: boolean;
    readonly error?: string;
}

@Singleton
export class AgencyService implements IAgencyService {
    private readonly agencies: Map<string, IAgency> = new Map<string, IAgency>();
    private readonly _agency: AgencyModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @ISessionService private readonly sessionService: ISessionService) {

            this.sessionService.onSessionChanged(() => {
                if (!this.sessionService.currentSession) {
                    this.agencies.clear();
                }
            });

    }

    get agency(): AgencyModel {
        return this._agency;
    }

    addAgency(agency: IAgency): Promise<IAddAgencyResult> {
        return this.clientService.addAgency(agency);
    }

    async getAgency(agencyOri: string): Promise<AgencyModel> {
        if (this._agency) return this._agency;

        const cachedAgency = this.agencies.get(agencyOri);
        if (cachedAgency) {
            this.createModel(cachedAgency);
            return this._agency;
        }

        // TODO: If we get here, just return an empty model so the page loads. See if there is a better way.
        return AgencyModel.create();
    }

    async getAgencies(): Promise<Array<IAgency>> {
        if (this.agencies.size > 0) {
            return [...this.agencies.values()];
        }

        const response = await this.clientService.getAgencyList();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching the agencies: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        response.result.forEach((agency) => {
            this.agencies.set(agency.ori, agency);
        });

        return [...this.agencies.values()];
    }

    setAgency(agency: AgencyModel) {
        (<Mutable<AgencyModel>>this._agency) = agency;
    }

    private createModel(agency: IAgency): void {
        (<Mutable<AgencyModel>>this._agency) = AgencyModel.create();
    }
}