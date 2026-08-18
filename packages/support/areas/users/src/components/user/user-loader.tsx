import * as zod from "zod";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { UserModel } from "../../models";
import { IUserService } from "../../services";
import { UserDetails } from "./user-details";

type IUserLoaderParams = {
    /** The agency ori part of the url. */
    readonly agencyOri: string;
    /** The user id part of the url. */
    readonly userId: string;
}

const userLoaderParamsSchema = zod.object({
    userId: zod.string().regex(/^\d+$/, "Must be a number"),
});

/** Defines the component that handles fetching the user details, whether from cache or the server. */
export default function UserLoader(): React.JSX.Element {
    const { userId } = useParams<IUserLoaderParams>();

    const isNewUser = !userId || userId === "new";

    if (!isNewUser) {
        const parseResult = userLoaderParamsSchema.safeParse({ userId });
        if (!parseResult.success) {
            return <CAlert type="danger">The user id must be a valid number.</CAlert>;
        }
    }

    const userService = useService<IUserService>(IUserService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [user, setUser] = useState<UserModel | undefined>(undefined);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        const loadUser = async () => {
            setIsLoading(true);
            setErrorMessage(null);

            try {
                if (isMounted) {
                    if (isNewUser) {
                        setUser(UserModel.create());
                        return;
                    }

                    const response = await userService.getUser(parseInt(userId));
                    
                    setUser(UserModel.create({ 
                        additionalInfo: response.additionalInfo,
                        agencies: response.agencies,
                        badgeId: response.badgeId,
                        disabled: response.disabled,
                        email: response.email,
                        externalUserId: response.externalUserId,
                        firstName: response.firstName,
                        fullName: response.fullName,
                        lastName: response.lastName,
                        officerId: response.officerId,
                        phone: response.phone,
                        roles: response.roles,
                        status: response.status,
                        userName: response.userName
                    }));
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

        loadUser();

        return () => {
            isMounted = false;
        };
    }, [userId]);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing user data...</span>
            </div>
        );
    }

    if (!user) {
        return (<CAlert type="danger">{`No user could be found for the id: ${userId}`}</CAlert>);
    }

    return (
        <UserDetails user={user} />
    );
}