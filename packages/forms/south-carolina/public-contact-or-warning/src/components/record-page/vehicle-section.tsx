import React, { useCallback } from "react";
import { useService } from "@common/react";
import { IOptionValue, ISectionBinding, IValueListController, FBorder, FFieldCheckbox, FFieldControl, FFieldInput, FFieldSelect, FFormStackPanel, FSection } from "@forms/core";

import { VehicleSectionModel } from "../../models/record-page/vehicle-section";
import { getVehicleModelCacheKey, IPublicContactOrWarningService, ValueListCacheKey } from "../../services";

interface IVehicleSectionProps {
    /** Binds this section to the form controller, supplying its current values and applying changes back to the form. */
    readonly binding: ISectionBinding<VehicleSectionModel>;
    /** Caches the value lists backing this section's option fields, so they are only loaded once per form. */
    readonly valueListController: IValueListController;
}

/** Defines the vehicle section of the public contact/warning record. */
export const VehicleSection = ({ binding, valueListController }: IVehicleSectionProps): React.JSX.Element => {
    const section = binding.get();
    const publicContactOrWarningService = useService<IPublicContactOrWarningService>(IPublicContactOrWarningService);

    const licenseNumber = section.getLicenseNumber();
    const state = section.getState();
    const make = section.getMake();
    const model = section.getModel();
    const year = section.getYear();
    const cmv = section.getCmv();

    const loadStateOptions = useCallback(() => publicContactOrWarningService.getStateOptions(), [publicContactOrWarningService]);
    const loadMakeOptions = useCallback(() => publicContactOrWarningService.getVehicleMakeOptions(), [publicContactOrWarningService]);

    // The model list is the one value list on this record that depends on another field, and the dependency lives
    // here rather than in the schema: the chosen make's code goes into both the cache key and the loader, and the
    // select reloads whenever either changes. That is all a parent/child list needs, so no field has to carry any
    // notion of another field.
    const makeCode = make.getValue().value;
    const modelCacheKey = getVehicleModelCacheKey(makeCode);
    const loadModelOptions = useCallback(
        () => publicContactOrWarningService.getVehicleModelOptions(makeCode),
        [publicContactOrWarningService, makeCode]);

    return (
        <FSection>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={173} label={licenseNumber.label} labelFor={licenseNumber.id} borderEdges={["top"]}>
                    <FFieldInput
                        id={licenseNumber.id}
                        disabled={!licenseNumber.getIsEnabled()}
                        invalid={licenseNumber.getHasError()}
                        value={licenseNumber.getValue()}
                        onChange={(value) => binding.setValue(section.licenseNumber, value)}
                    />
                </FFieldControl>
                <FFieldControl width={85} label={state.label} labelFor={state.id} borderEdges={["left", "top"]}>
                    <FFieldSelect
                        id={state.id}
                        cacheKey={ValueListCacheKey.state}
                        controller={valueListController}
                        disabled={!state.getIsEnabled()}
                        format="valueOnly"
                        invalid={state.getHasError()}
                        options={loadStateOptions}
                        searchable
                        value={state.getValue()}
                        onChange={(value) => binding.setValue(section.state, value as IOptionValue)}
                    />
                </FFieldControl>
                <FFieldControl width={150} label={make.label} labelFor={make.id} borderEdges={["left", "top"]}>
                    <FFieldSelect
                        id={make.id}
                        cacheKey={ValueListCacheKey.vehicleMake}
                        controller={valueListController}
                        disabled={!make.getIsEnabled()}
                        format="descriptionOnly"
                        invalid={make.getHasError()}
                        options={loadMakeOptions}
                        searchable
                        value={make.getValue()}
                        onChange={(value) => {
                            const selected = value as IOptionValue;

                            // both fields move in one update, so the form is never momentarily holding a model
                            // belonging to a make it no longer has. The comparison is against the section handed
                            // to the callback rather than the one captured during render, and re-picking the make
                            // already chosen leaves the model alone.
                            binding.update(current => {
                                const updated = current.set(current.make, current.getMake().setValue(selected));

                                return selected.value === current.getMake().getValue().value
                                    ? updated
                                    : updated.set(current.model, current.getModel().setDefaultValue());
                            });
                        }}
                    />
                </FFieldControl>
                <FFieldControl width={65} label={year.label} labelFor={year.id} borderEdges={["left", "top"]}>
                    <FFieldInput
                        id={year.id}
                        disabled={!year.getIsEnabled()}
                        invalid={year.getHasError()}
                        value={year.getValue()}
                        onChange={(value) => binding.setValue(section.year, Number(value))}
                    />
                </FFieldControl>
                <FBorder width={115} height={44} borderEdges={["left", "top"]}>
                    <FFieldCheckbox
                        id={cmv.id}
                        label={cmv.label}
                        checked={cmv.getValue() as boolean}
                        disabled={!cmv.getIsEnabled()}
                        invalid={cmv.getHasError()}
                        onChange={(checked) => binding.setValue(section.cmv, checked)}
                    />
                </FBorder>
            </FFormStackPanel>
            <FFormStackPanel height={44} direction="horizontal">
                <FFieldControl width={588} label={model.label} labelFor={model.id} borderEdges={["top"]}>
                    <FFieldSelect
                        id={model.id}
                        cacheKey={modelCacheKey}
                        controller={valueListController}
                        // a model only means anything underneath a make, so the field stays shut until one is
                        // chosen - which also keeps the model list from being fetched at all until then
                        disabled={!makeCode || !model.getIsEnabled()}
                        format="descriptionOnly"
                        invalid={model.getHasError()}
                        options={loadModelOptions}
                        placeholder={makeCode ? "Select..." : "Select a make first"}
                        searchable
                        value={model.getValue()}
                        onChange={(value) => binding.setValue(section.model, value as IOptionValue)}
                    />
                </FFieldControl>
            </FFormStackPanel>
        </FSection>
    );
};
