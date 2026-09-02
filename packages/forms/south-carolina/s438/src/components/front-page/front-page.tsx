import React from "react";
import { IControllerManager, IPageBinding, FDropzone } from "@forms/core";

import { FrontPageModel } from "../../models/front-page/front-page";

import HeaderSection from "./header-section";
import ViolatorSection from "./violator-section";
import ViolationSection from "./violation-section";
import VehicleSection from "./vehicle-section";
import OwnerSection from "./owner-section";
import CourtSection from "./court-section";
import ViolationLocationSection from "./violation-location-section";
import ArrestingOfficerSection from "./arresting-officer-section";
import FooterSection from "./footer-section";

interface IFrontPageProps {
    /** The controllers belonging to the form this page is part of. */
    readonly controllers: IControllerManager;
    /** Binds this page instance to the form controller. */
    readonly binding: IPageBinding<FrontPageModel>;
    /** When true, the drag-and-drop import targets are not offered. */
    readonly isReadOnly?: boolean;
}

/** Defines the front page of the S438 citation form. */
export default function FrontPage({ controllers, binding, isReadOnly }: IFrontPageProps): React.JSX.Element {
    const dragAndDropController = controllers.getDragAndDropController();
    const frontPage = binding.get();

    return (
        <>
            <HeaderSection section={frontPage.getHeaderSection()} />
            <FDropzone
                controller={dragAndDropController}
                dropzone={frontPage.getDropzone("front-page-violator-dropzone")}
                type="person"
                onDrop={isReadOnly ? undefined : (dropzone) => binding.update((page) => {
                    const violatorSection = page.getViolatorSection();
                    const updatedSection = dropzone.applyTo(violatorSection, {
                        first_name: violatorSection.firstName,
                        middle_name: violatorSection.middleName,
                        last_name: violatorSection.lastName,
                        address: violatorSection.streetAddress,
                        city: violatorSection.city,
                        state: violatorSection.state,
                        zip_code: violatorSection.zipCode
                    });

                    return page.set(page.violatorSection, updatedSection).setDropzone(dropzone.name, dropzone);
                })}
            >
                <ViolatorSection binding={binding.getSection(frontPage.violatorSection)} />
            </FDropzone>
            <ViolationSection binding={binding.getSection(frontPage.violationSection)} />
            <FDropzone
                controller={dragAndDropController}
                dropzone={frontPage.getDropzone("front-page-vehicle-dropzone")}
                type="vehicle"
                onDrop={isReadOnly ? undefined : (dropzone) => binding.update((page) => {
                    const vehicleSection = page.getVehicleSection();
                    const updatedSection = dropzone.applyTo(vehicleSection, {
                        make: vehicleSection.make,
                        year: vehicleSection.year
                    });

                    return page.set(page.vehicleSection, updatedSection).setDropzone(dropzone.name, dropzone);
                })}
            >
                <VehicleSection binding={binding.getSection(frontPage.vehicleSection)} />
            </FDropzone>
            <FDropzone
                controller={dragAndDropController}
                dropzone={frontPage.getDropzone("front-page-owner-dropzone")}
                type="person"
                onDrop={isReadOnly ? undefined : (dropzone) => binding.update((page) => {
                    const ownerSection = page.getOwnerSection();
                    const updatedSection = dropzone.applyTo(ownerSection, {
                        first_name: ownerSection.firstName,
                        middle_name: ownerSection.middleName,
                        last_name: ownerSection.lastName,
                        address: ownerSection.streetAddress,
                        city: ownerSection.city,
                        state: ownerSection.state,
                        zip_code: ownerSection.zipCode
                    });

                    return page.set(page.ownerSection, updatedSection).setDropzone(dropzone.name, dropzone);
                })}
            >
                <OwnerSection binding={binding.getSection(frontPage.ownerSection)} />
            </FDropzone>
            <div className="row g-0">
                <div className="col-12 text-center border border-dark border-bottom-0">
                    <small className="fw-bold">YOU ARE SUMMONED TO APPEAR BEFORE THE TRIAL COURT</small>
                </div>
            </div>
            <CourtSection binding={binding.getSection(frontPage.courtSection)} />
            <ViolationLocationSection binding={binding.getSection(frontPage.violationLocationSection)} />
            <ArrestingOfficerSection binding={binding.getSection(frontPage.arrestingOfficerSection)} />
            <FooterSection binding={binding.getSection(frontPage.footerSection)} />
        </>
    );
}
