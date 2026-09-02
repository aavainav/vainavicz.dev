import React from "react";
import { IControllerManager, IPageBinding, FDropzone, FFormStackPanel } from "@forms/core";

import { RecordPageModel } from "../../models/record-page/record-page";

import { AgencySection } from "./agency-section";
import { PersonSection } from "./person-section";
import { PersonRaceSection } from "./person-race-section";
import { LatitudeLongitudeSection } from "./latitude-longitude-section";
import { RouteSection } from "./route-section";
import { StopSection } from "./stop-section";
import { VehicleSection } from "./vehicle-section";
import { OfficerSection } from "./officer-section";
import { NatureOfContactSection } from "./nature-of-contact-section";
import { PrimaryReasonSection } from "./primary-reason-section";
import { SearchesSection } from "./searches-section";

interface IRecordPageProps {
    /** The controllers belonging to the form this page is part of. */
    readonly controllers: IControllerManager;
    /** Binds this page instance to the form controller. */
    readonly binding: IPageBinding<RecordPageModel>;
    /** Whether the record page's fields are read-only. */
    readonly isReadOnly?: boolean;
}

/** Defines the record page of the public contact/warning form. */
export default function RecordPage({ controllers, binding, isReadOnly }: IRecordPageProps): React.JSX.Element {
    const dragAndDropController = controllers.getDragAndDropController();
    const recordPage = binding.get();

    return (
        <>
            <AgencySection binding={binding.getSection(recordPage.agencySection)} />
            <FDropzone
                controller={dragAndDropController}
                dropzone={recordPage.getDropzone("record-page-person-dropzone")}
                type="person"
                onDrop={isReadOnly ? undefined : (dropzone) => binding.update((page) => {
                    const personSection = page.getPersonSection();
                    const updatedSection = dropzone.applyTo(personSection, {
                        first_name: personSection.firstName,
                        middle_name: personSection.middleInitial,
                        last_name: personSection.lastName
                    });

                    return page.set(page.personSection, updatedSection).setDropzone(dropzone.name, dropzone);
                })}
            >
                <PersonSection binding={binding.getSection(recordPage.personSection)} />
            </FDropzone>

            <FFormStackPanel direction="horizontal">
                <PersonRaceSection binding={binding.getSection(recordPage.personSection)} />
                <LatitudeLongitudeSection binding={binding.getSection(recordPage.personSection)} />
            </FFormStackPanel>

            <RouteSection binding={binding.getSection(recordPage.routeSection)} />
            <StopSection binding={binding.getSection(recordPage.stopSection)} />
            <FDropzone
                controller={dragAndDropController}
                dropzone={recordPage.getDropzone("record-page-vehicle-dropzone")}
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
                <VehicleSection binding={binding.getSection(recordPage.vehicleSection)} />
            </FDropzone>
            <OfficerSection binding={binding.getSection(recordPage.officerSection)} />
            <NatureOfContactSection binding={binding.getSection(recordPage.natureOfContactSection)} />
            <PrimaryReasonSection binding={binding.getSection(recordPage.primaryReasonSection)} />
            <SearchesSection binding={binding.getSection(recordPage.searchesSection)} />
        </>
    );
}
