import type { Dictionary } from "./types";
import { common, hero, meta, nav } from "./si/core";
import { home } from "./si/home";
import {
  capabilitiesCopy,
  divisions,
  divisionsPage,
} from "./si/capabilities-divisions";
import {
  projects,
  solutionsPage,
  technologiesPage,
} from "./si/solutions-tech-projects";
import {
  industriesPage,
  lifecycle,
  processPage,
} from "./si/industries-process";
import {
  about,
  contactPage,
  engineeringPage,
  philosophy,
} from "./si/company-contact";
import { form, privacy } from "./si/form-privacy";

export const si: Dictionary = {
  meta,
  common,
  nav,
  hero,
  home,
  divisionsPage,
  capabilitiesCopy,
  divisions,
  solutionsPage,
  technologiesPage,
  projects,
  industriesPage,
  lifecycle,
  processPage,
  philosophy,
  about,
  engineeringPage,
  contactPage,
  form,
  privacy,
};
