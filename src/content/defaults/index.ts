import type { SiteContent } from "../types";
import { defaultProjects, defaultProjectCategories } from "./projects";
import { defaultPosts, defaultPostCategories } from "./posts";
import { defaultAbout, defaultCv, defaultGallery, defaultHome } from "./sections";

/** The content that shipped with the site. Seeds the database and is the offline fallback. */
export const defaultContent: SiteContent = {
  projects: defaultProjects,
  posts: defaultPosts,
  cv: defaultCv,
  about: defaultAbout,
  home: defaultHome,
  gallery: defaultGallery,
  settings: {
    projectCategories: defaultProjectCategories,
    postCategories: defaultPostCategories,
  },
};
