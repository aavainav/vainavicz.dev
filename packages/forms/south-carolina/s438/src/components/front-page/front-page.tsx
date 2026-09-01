import React from "react";
import { FDragAndDropProvider, FDropzone } from "@forms/core";
import { FrontPageModel } from "../../models/front-page/front-page";
import { applyDropzoneFields } from "../../utils/apply-dropzone-fields";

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
    /** The front page's current field values. */
    readonly frontPage: FrontPageModel;
    /** Invoked when a field in the front page changes. */
    onChange?: (page: FrontPageModel) => void;
    /** When true, the drag-and-drop import targets are not offered. */
    readonly isReadOnly?: boolean;
}

/** Defines the front page of the S438 citation form. */
export default function FrontPage({ frontPage, onChange, isReadOnly }: IFrontPageProps): React.JSX.Element {
    const violatorSection = frontPage.getViolatorSection();
    const ownerSection = frontPage.getOwnerSection();
    const vehicleSection = frontPage.getVehicleSection();

    return (
        <FDragAndDropProvider>
            <HeaderSection section={frontPage.getHeaderSection()} />
            <FDropzone
                dropzone={frontPage.getDropzone("front-page-violator-dropzone")}
                type="person"
                onDrop={isReadOnly ? undefined : (dropzone) => {
                    const updatedSection = applyDropzoneFields(violatorSection, dropzone, {
                        first_name: violatorSection.firstName,
                        middle_name: violatorSection.middleName,
                        last_name: violatorSection.lastName,
                        address: violatorSection.streetAddress,
                        city: violatorSection.city,
                        state: violatorSection.state,
                        zip_code: violatorSection.zipCode
                    });
                    onChange?.(frontPage.set(frontPage.violatorSection, updatedSection).setDropzone(dropzone.name, dropzone));
                }}
            >
                <ViolatorSection section={violatorSection} onChange={(section) => onChange?.(frontPage.set(frontPage.violatorSection, section))} />
            </FDropzone>
            <ViolationSection section={frontPage.getViolationSection()} onChange={(section) => onChange?.(frontPage.set(frontPage.violationSection, section))} />
            <FDropzone
                dropzone={frontPage.getDropzone("front-page-vehicle-dropzone")}
                type="vehicle"
                onDrop={isReadOnly ? undefined : (dropzone) => {
                    const updatedSection = applyDropzoneFields(vehicleSection, dropzone, {
                        make: vehicleSection.make,
                        year: vehicleSection.year
                    });
                    onChange?.(frontPage.set(frontPage.vehicleSection, updatedSection).setDropzone(dropzone.name, dropzone));
                }}
            >
                <VehicleSection section={vehicleSection} onChange={(section) => onChange?.(frontPage.set(frontPage.vehicleSection, section))} />
            </FDropzone>
            <FDropzone
                dropzone={frontPage.getDropzone("front-page-owner-dropzone")}
                type="person"
                onDrop={isReadOnly ? undefined : (dropzone) => {
                    const updatedSection = applyDropzoneFields(ownerSection, dropzone, {
                        first_name: ownerSection.firstName,
                        middle_name: ownerSection.middleName,
                        last_name: ownerSection.lastName,
                        address: ownerSection.streetAddress,
                        city: ownerSection.city,
                        state: ownerSection.state,
                        zip_code: ownerSection.zipCode
                    });
                    onChange?.(frontPage.set(frontPage.ownerSection, updatedSection).setDropzone(dropzone.name, dropzone));
                }}
            >
                <OwnerSection section={ownerSection} onChange={(section) => onChange?.(frontPage.set(frontPage.ownerSection, section))} />
            </FDropzone>
            <div className="row g-0">
                <div className="col-12 text-center border border-dark border-bottom-0">
                    <small className="fw-bold">YOU ARE SUMMONED TO APPEAR BEFORE THE TRIAL COURT</small>
                </div>
            </div>
            <CourtSection section={frontPage.getCourtSection()} onChange={(section) => onChange?.(frontPage.set(frontPage.courtSection, section))} />
            <ViolationLocationSection section={frontPage.getViolationLocationSection()} onChange={(section) => onChange?.(frontPage.set(frontPage.violationLocationSection, section))} />
            <ArrestingOfficerSection section={frontPage.getArrestingOfficerSection()} onChange={(section) => onChange?.(frontPage.set(frontPage.arrestingOfficerSection, section))} />
            <FooterSection section={frontPage.getFooterSection()} onChange={(section) => onChange?.(frontPage.set(frontPage.footerSection, section))} />
        </FDragAndDropProvider>
    );
}
