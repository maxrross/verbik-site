import { apps } from "./apps";
import { studio } from "./studio";
import { dictionaryPages } from "./languages";

export const paths = ["/", ...dictionaryPages.map(page => "/" + page.slug), "/pricing", "/about", "/help", "/privacy", "/terms"];
export const plans = [
    ["US price", "Free", "$9.99 monthly or $39.99 annually"],
    ["Complete entries", "300 common Hebrew words", "All 30,912 entries in version 1.10.0"],
    ["Daily Practice", "No", "Five words at your level"],
    ["Games", "No", "Cards, Pairs and Rush"],
];
export const pricingNote = "Apple shows local prices and any eligible trial before purchase. Subscriptions renew automatically unless canceled. Existing lifetime purchases keep full Pro access.";
export function productText(full: boolean) {
    const app = apps[0];
    const content = [
        "# Verbik: Hebrew Verbs",
        app.description,
        "Published by Grove LLC. Requires iOS 17 or iPadOS 17 or later. Modern Hebrew only since 1.10.0. Spanish, Russian, Italian, French and Portuguese dictionaries have been discontinued. Translated definitions remain available.",
        "App Store: " + app.appStoreUrl,
        "Support: " + studio.supportEmail,
        "## Official pages",
        paths.map(path => "- " + studio.siteUrl + path).join("\n"),
        "## Free and Pro",
        ...plans.map(([label, free, pro]) => label + " — Free: " + free + ". Pro: " + pro + "."),
        pricingNote,
    ];
    if (full) {
        content.push("## Using Verbik", ...app.features.map(row => row.title + " " + row.body),
            ...[...(app.faqItems || []), ...dictionaryPages[0].faq].map(row => "## " + row.question + "\n\n" + row.answer),
            "## Worked examples", ...dictionaryPages[0].searchExamples.map(row => row.query + " → " + row.result + ". " + row.explanation),
            "The web exercise covers five forms. Use the app for dictionary lookup. For sentence translation, a structured course or Biblical Hebrew, use a dedicated resource.");
    }
    return content.join("\n\n") + "\n";
}
