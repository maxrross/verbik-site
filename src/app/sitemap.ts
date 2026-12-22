import type { MetadataRoute } from "next";
import { studio } from "../config/studio";
import { paths } from "../config/product";

export default function sitemap(): MetadataRoute.Sitemap {
    return paths.map(path => ({ url: studio.siteUrl + path }));
}
