import { SectionModel, ISection, IField } from "@forms/core";

export interface IAgencySection extends ISection {

}

export interface IAgencySectionAttributes extends Omit<IAgencySection, "id" | "revision"> {
}

export interface IAgencySectionModelAttributes extends IAgencySection {
}

export interface IAgencySectionModel extends ISection {

}

export class AgencySectionModel extends SectionModel implements IAgencySection {

}