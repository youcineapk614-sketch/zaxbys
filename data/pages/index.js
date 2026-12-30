// All content pages rendered by app/[slug]/page.js.
import { menuPages } from "./menuPages";
import { categoryPages } from "./categoryPages";
import { infoPages } from "./infoPages";
import { locationsPage } from "./locationsPage";
import { dealPages } from "./dealPages";
import { companyPages } from "./companyPages";
import { careersPage } from "./careersPage";

export const pages = [...menuPages, ...categoryPages, ...infoPages, careersPage, locationsPage, ...dealPages, ...companyPages];

export const getPage = (slug) => pages.find((page) => page.slug === slug);
