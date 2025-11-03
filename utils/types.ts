import { IconType } from "react-icons";

export enum SelectedPage {
  Home = "home",
  About = "about",
  Benefits = "benefits",
  Services = "services",
  Contact = "contact",
}

export interface BenefitType {
  icon: IconType;
  title: string;
  description: string;
  setSelectedPage?: (value: SelectedPage) => void;
}

export interface ClassType {
  name: string;
  description?: string;
  image: string;
}
