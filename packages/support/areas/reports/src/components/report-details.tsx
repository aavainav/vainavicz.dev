import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CContainer } from "@common/ui/dist/components/container";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { IToastService } from "@support/workbench";

import { IReportLoaderResult } from "./report-loader";
import { INavTabService, ITabPanePair } from "../services";
import { isUuidV4 } from "../utils/string";

type IReportDetailsParams = {
    /** The state abbreviation part of the url. */
    readonly stateAbbreviation: string;
    /** The unique identifier part of the url. */
    readonly uniqueIdentifier: string;
}

export default function ReportDetails(): React.JSX.Element {
    const { report } = useLoaderData<IReportLoaderResult>();
    const { stateAbbreviation, uniqueIdentifier } = useParams<IReportDetailsParams>();

    const navTabService: INavTabService = useService<INavTabService>(INavTabService);
    const toastService: IToastService = useService<IToastService>(IToastService);

    const [tabsWithProps, setTabsWithProps] = useState<Array<ITabPanePair<any>>>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        const loadTabModels = async () => {
            setIsLoading(true);

            try {
                if (!stateAbbreviation || !uniqueIdentifier) {
                    throw new Error("The report route is missing a state abbreviation or unique identifier.");
                }

                const resolvedTabs = await navTabService.resolveTabs({ stateAbbreviation, uniqueIdentifier });

                if (isMounted) {
                    setTabsWithProps(resolvedTabs);
                }
            } catch (error) {
                if (isMounted) {
                    toastService.showToast({ type: "danger", message: `There was an issue preparing the tab models: ${String(error)}` });
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        navTabService.registerReport(report);
        loadTabModels();

        return () => {
            isMounted = false;
        };
    }, []);

    if (!uniqueIdentifier || !isUuidV4(uniqueIdentifier)) {
        return (
            <CAlert type="danger">
                The client unique identifier is required and in the correct format to search for a report - <span className="fst-italic">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</span>
            </CAlert>
        );
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing tab data...</span>
            </div>
        );
    }

    return (
        <CContainer>
            <CPage>
                <CPageContent>
                    <CNavTab 
                        id="reports-nav-tabs"
                        defaultTab={tabsWithProps[0]?.tab.name ?? ""}
                        pairs={tabsWithProps}
                        style="tabs"
                    />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}