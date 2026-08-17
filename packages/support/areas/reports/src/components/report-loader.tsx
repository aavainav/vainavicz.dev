import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { ReportDetails } from "./report-details";
import { INavTabService, IReportService, ITabPanePair } from "../services";
import { isUuidV4 } from "../utils/string";

type IReportLoaderParams = {
    /** The state abbreviation part of the url. */
    readonly stateAbbreviation: string;
    /** The unique identifier part of the url. */
    readonly uniqueIdentifier: string;
}

export default function ReportLoader(): React.JSX.Element {
    const { stateAbbreviation, uniqueIdentifier } = useParams<IReportLoaderParams>();

    if (!stateAbbreviation || !uniqueIdentifier) {
        return (
            <CAlert type="danger">
                The report route is missing a state abbreviation or unique identifier.
            </CAlert>
        );
    }

    if (!isUuidV4(uniqueIdentifier)) {
        return (
            <CAlert type="danger">
                The client unique identifier is required and in the correct format to search for a report - <span className="fst-italic">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</span>
            </CAlert>
        );
    }

    const navTabService = useService<INavTabService>(INavTabService);
    const reportService = useService<IReportService>(IReportService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [tabsWithProps, setTabsWithProps] = useState<Array<ITabPanePair<any>>>([]);

    useEffect(() => {
        let isMounted = true;

        const loadReport = async () => {
            setIsLoading(true);
            setErrorMessage(null);

            try {
                if (isMounted) {
                    const response = await reportService.getReportByIdentifier(uniqueIdentifier);

                    if (!response.success || response.error) {
                        throw new Error(`There was an error fetching the report data for report: ${uniqueIdentifier}.`);
                    }

                    if (!response.result) {
                        throw new Error(`The fetched report returned no data for report: ${uniqueIdentifier}.`)
                    }

                    navTabService.registerReport(response.result);

                    const resolvedTabs = await navTabService.resolveTabs({ stateAbbreviation, uniqueIdentifier });
                    
                    setTabsWithProps(resolvedTabs);
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(`There was an issue preparing the tab models: ${error}`);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadReport();

        return () => {
            isMounted = false;
        };
    }, [stateAbbreviation, uniqueIdentifier]);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing report data...</span>
            </div>
        );
    }

    return (<ReportDetails tabs={tabsWithProps} />);
}