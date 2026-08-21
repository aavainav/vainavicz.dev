import * as zod from "zod";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

//import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { AgencyDetails } from "./agency-details";
import { AgencyModel } from "../../models";
//import { IAgencyService } from "../../services";

type IAgencyLoaderParams = {
    /** The agency ori part of the url. */
    readonly agencyOri: string;
}

const agencyLoaderParamsSchema = zod.object({
    agencyOri: zod.string(),
});

/** Defines the component that handles fetching the agency details, whether from cache or the server. */
export const AgencyLoader = (): React.JSX.Element => {
    const { agencyOri } = useParams<IAgencyLoaderParams>();

    const isNewAgency = !agencyOri || agencyOri === "new";

    if (!isNewAgency) {
        const parseResult = agencyLoaderParamsSchema.safeParse({ agencyOri });
        if (!parseResult.success) {
            return <CAlert type="danger">The agency ori must be provided and in the following format: AB3999999</CAlert>;
        }
    }

    //const agencyService = useService<IAgencyService>(IAgencyService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [agency, setAgency] = useState<AgencyModel | undefined>(undefined);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        const loadAgency = async () => {
            setIsLoading(true);
            setErrorMessage(null);

            try {
                if (isMounted) {
                    if (isNewAgency) {
                        setAgency(AgencyModel.create());
                        return;
                    }

                    //const response = await agencyService.getAgency(agencyOri);
                    
                    setAgency(AgencyModel.create());
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(`There was an issue preparing the agency model: ${error}`);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadAgency();

        return () => {
            isMounted = false;
        };
    }, [agencyOri]);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing agency data...</span>
            </div>
        );
    }

    if (!agency) {
        return (<CAlert type="danger">{`No agency could be found for the id: ${agencyOri}`}</CAlert>);
    }

    return (
        <AgencyDetails agency={agency} />
    );
}