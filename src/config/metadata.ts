import type { Metadata } from "next";
import { studio } from "./studio";

export const defaultSiteTitle = "Verbik: Hebrew Verbs, Dictionary & Practice";
export const defaultSiteDescription = "Look up Hebrew words and verb forms with or without vowel marks, see every tense with roots and verb patterns, and practice what you want to remember. On iPhone and iPad.";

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
