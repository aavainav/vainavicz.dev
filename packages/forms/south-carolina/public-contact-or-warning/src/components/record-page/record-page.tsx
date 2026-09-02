import React from "react";
import { FFormStackPanel } from "@forms/core";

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
    /** Whether the record page's fields are read-only. */
    readonly isReadOnly?: boolean;
    /** The record page's current field values. */
    readonly recordPage: RecordPageModel;
    /** Invoked when a field in the record page changes. */
    onChange?: (page: RecordPageModel) => void;
}

/** Defines the record page of the public contact/warning form. */
export default function RecordPage({ recordPage, onChange }: IRecordPageProps): React.JSX.Element {
    return (
        <>
            <AgencySection section={recordPage.getAgencySection()} onChange={(section) => onChange?.(recordPage.set(recordPage.agencySection, section))} />
            <PersonSection section={recordPage.getPersonSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.personSection, section))} />

            <FFormStackPanel direction="horizontal">
                <PersonRaceSection section={recordPage.getPersonSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.personSection, section))} />
                <LatitudeLongitudeSection section={recordPage.getPersonSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.personSection, section))} />
            </FFormStackPanel>

            <RouteSection section={recordPage.getRouteSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.routeSection, section))} />
            <StopSection section={recordPage.getStopSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.stopSection, section))} />
            <VehicleSection section={recordPage.getVehicleSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.vehicleSection, section))} />
            <OfficerSection section={recordPage.getOfficerSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.officerSection, section))} />
            <NatureOfContactSection section={recordPage.getNatureOfContactSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.natureOfContactSection, section))} />
            <PrimaryReasonSection section={recordPage.getPrimaryReasonSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.primaryReasonSection, section))} />
            <SearchesSection section={recordPage.getSearchesSection()} onChange={(section) => onChange?.(recordPage.set(recordPage.searchesSection, section))} />
        </>
    );
}
