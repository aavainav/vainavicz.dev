import * as zod from "zod";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

//import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { CodeListDetails } from "./code-list-details";
import { CodeListModel } from "../../models";
//import { ICodeListService } from "../../services";

type ICodeListLoaderParams = {
    /** The code list id part of the url. */
    readonly codeListId: string;
}

const codeListLoaderParamsSchema = zod.object({
    codeListId: zod.string().regex(/^\d+$/, "Must be a number"),
});

/** Defines the component that handles fetching code lists, whether from cache or the server. */
export const CodeListLoader = (): React.JSX.Element => {
    const { codeListId } = useParams<ICodeListLoaderParams>();

    const isNewCodeList = !codeListId || codeListId === "new";

    if (!isNewCodeList) {
        const parseResult = codeListLoaderParamsSchema.safeParse({ codeListId });
        if (!parseResult.success) {
            return <CAlert type="danger">The code list id must be a valid number.</CAlert>;
        }
    }

    //const codeListService = useService<ICodeListService>(ICodeListService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [codeList, setCodeList] = useState<CodeListModel | undefined>(undefined);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        const loadCodeList = async () => {
            setIsLoading(true);
            setErrorMessage(null);

            try {
                if (isMounted) {
                    if (isNewCodeList) {
                        setCodeList(CodeListModel.create());
                        return;
                    }

                    //const response = await codeListService.getCodeList(parseInt(codeListId));
                    
                    setCodeList(CodeListModel.create());
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(`There was an issue preparing the code list model: ${error}`);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadCodeList();

        return () => {
            isMounted = false;
        };
    }, [codeListId]);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing code list data...</span>
            </div>
        );
    }

    if (!codeList) {
        return (<CAlert type="danger">{`No code list could be found for the id: ${codeListId}`}</CAlert>);
    }

    return (
        <CodeListDetails codeList={codeList} />
    );
}