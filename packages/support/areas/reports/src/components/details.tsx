import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CIcon } from "@common/ui/dist/components/icon";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { IToastService } from "@support/workbench";

import { INavTabService, ITabPanePair } from "../services";
import { isUuidV4 } from "../utils/string";

type IReportDetailsParams = {
    /** The state abbreviation part of the url. */
    readonly stateAbbreviation: string;
    /** The unique identifier part of the url. */
    readonly uniqueIdentifier: string;
}

export default function ReportDetails(): React.JSX.Element {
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

        loadTabModels();

        return () => {
            isMounted = false;
        };
    }, []);

    if (!uniqueIdentifier || !isUuidV4(uniqueIdentifier)) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <span className="d-flex align-items-center text-muted fst-italic">
                    <span className="me-4"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                    The client unique identifier is required and in the correct format to search for a report - <span className="fst-italic">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</span>
                </span>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <span className="me-4"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                <span className="d-flex align-items-center text-muted fst-italic">Preparing tab data...</span>
            </div>
        );
    }

    return (
        <CContainer>
            <CPage>
                <CPageContent>
                    <CNavTab 
                        id="workbench-nav-tabs"
                        defaultTab={tabsWithProps[0]?.tab.name ?? ""}
                        pairs={tabsWithProps}
                        style="tabs"
                    />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}