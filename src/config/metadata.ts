import type { Metadata } from "next";
import { studio } from "./studio";

export const defaultSiteTitle = "Verbik: Hebrew Verbs, Dictionary & Practice";
export const defaultSiteDescription = "Find Hebrew verbs with or without vowel marks. See roots, conjugations and pronunciation, then practice five words a day on iPhone or iPad with Verbik Pro.";

export function buildPageMetadata({
    title,
    description,
    path,
}: {
    title: string;
    description: string;
    path: string;
}): Metadata {
    const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
    const absoluteUrl = new URL(normalizedPath, studio.siteUrl).toString();
    return {
        title,
        description,
        alternates: { canonical: normalizedPath },
        openGraph: {
            type: "website",
            url: absoluteUrl,
            siteName: "Verbik",
            title,
            description,
            images: [{ url: studio.logoPath, width: 1024, height: 1024, alt: "Verbik app icon" }],
        },
        twitter: { card: "summary", title, description, images: [studio.logoPath] },
    };
}
