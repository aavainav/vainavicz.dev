import React from "react";
import { useService } from "@common/react";
import { FFieldControl, FFieldInput, FFieldSelect, FFormStackPanel, FSection, IOptionValue } from "@forms/core";

import { PersonSectionModel } from "../../models/record-page/person-section";
import { IPublicContactOrWarningService } from "../../services";

interface IPersonRaceSectionProps {
    /** The person section's current field values. */
    readonly section: PersonSectionModel;
    /** Invoked when a field in the person section changes. */
    onChange?: (section: PersonSectionModel) => void;
}

/** Defines the person race section (the person contacted) of the public contact/warning record. */
export const PersonRaceSection = ({ section, onChange }: IPersonRaceSectionProps): React.JSX.Element => {
    const publicContactOrWarningService = useService<IPublicContactOrWarningService>(IPublicContactOrWarningService);

    const race = section.getRace();
    const gender = section.getGender();
    const dateOfBirth = section.getDateOfBirth();

    const genderOptions = publicContactOrWarningService.getGenderOptions();

    return (
        <FSection>
            <FFormStackPanel direction="horizontal">
                <FFieldControl width={118} label={race.label} labelFor={race.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={race.id}
                        disabled={!race.getIsEnabled()}
                        invalid={race.getHasError()}
                        value={race.getValue()}
                        onChange={(value) => onChange?.(section.set(section.race, race.setValue(value)))}
                    />
                </FFieldControl>
                <FFieldControl width={85} label={gender.label} labelFor={gender.id} borderEdges={["left", "top"]}>
                    <FFieldSelect
                        id={gender.id}
                        disabled={!gender.getIsEnabled()}
                        format="valueOnly"
                        invalid={gender.getHasError()}
                        options={genderOptions}
                        value={gender.getValue()}
                        onChange={(value) => onChange?.(section.set(section.gender, gender.setValue(value as IOptionValue)))}
                    />
                </FFieldControl>
                <FFieldControl width={180} label={dateOfBirth.label} labelFor={dateOfBirth.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        type="date"
                        id={dateOfBirth.id}
                        disabled={!dateOfBirth.getIsEnabled()}
                        invalid={dateOfBirth.getHasError()}
                        value={dateOfBirth.getValue()}
                        onChange={(value) => onChange?.(section.set(section.dateOfBirth, dateOfBirth.setValue(value)))}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
