import React from "react";
import { useService } from "@common/react";
import { IOptionValue, ISectionBinding, FFieldControl, FFieldInput, FFieldSelect, FFormStackPanel, FSection } from "@forms/core";

import { PersonSectionModel } from "../../models/record-page/person-section";
import { IPublicContactOrWarningService } from "../../services";

interface IPersonRaceSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<PersonSectionModel>;
}

/** Defines the person race section (the person contacted) of the public contact/warning record. */
export const PersonRaceSection = ({ binding }: IPersonRaceSectionProps): React.JSX.Element => {
    const section = binding.get();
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
                        onChange={(value) => binding.setValue(section.race, value)}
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
                        onChange={(value) => binding.setValue(section.gender, value as IOptionValue)}
                    />
                </FFieldControl>
                <FFieldControl width={180} label={dateOfBirth.label} labelFor={dateOfBirth.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        type="date"
                        id={dateOfBirth.id}
                        disabled={!dateOfBirth.getIsEnabled()}
                        invalid={dateOfBirth.getHasError()}
                        value={dateOfBirth.getValue()}
                        onChange={(value) => binding.setValue(section.dateOfBirth, value)}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
