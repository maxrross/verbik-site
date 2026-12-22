export interface DictionaryPageConfig {
    slug: string;
    name: string;
    flag: string;
    scriptGlyph: string;
    entryCount: number;
    title: string;
    description: string;
    heading: string;
    intro: string;
    image: string;
    imageAlt: string;
    imageIsRaw?: boolean;
    sourceSummary?: string;
    sourceLinks?: Array<{ label: string; url: string }>;
    searchExamples: Array<{ query: string; result: string; explanation: string }>;
    grammarFeatures: Array<{ title: string; description: string }>;
    faq: Array<{ question: string; answer: string }>;
}

export const dictionaryPages: DictionaryPageConfig[] = [
    {
        slug: "hebrew-verb-dictionary",
        name: "Hebrew",
        flag: "🇮🇱",
        scriptGlyph: "א",
        entryCount: 30912,
        title: "Hebrew Verb Dictionary – Find the Infinitive and Root",
        description: "Try a free Hebrew verb exercise with niqqud and transliteration. Look up conjugated forms, roots and binyanim offline with Verbik for iPhone and iPad.",
        heading: "Hebrew verb dictionary",
        intro: "Saw כתבתי in a message? It means “I wrote.” Search the form in Verbik to find לכתוב (to write), the root כ־ת־ב and the verb pattern Pa’al. You can also search by sound or English meaning.",
        image: "/apps/verbik/app-verbik-home-hebrew-framed.png",
        imageAlt: "Verbik Hebrew dictionary home screen in the app's iPhone frame",
        searchExamples: [
            { query: "לומד", result: "ללמוד", explanation: "Find the infinitive from a present-tense form." },
            { query: "ואכלתי", result: "לאכול", explanation: "Handle common attached Hebrew prefixes and a conjugated past form." },
            { query: "lilmod", result: "ללמוד", explanation: "Search by transliteration without switching keyboards." },
        ],
        grammarFeatures: [
            { title: "Niqqud-aware search", description: "Search Hebrew with or without vowel points and see vocalized forms where the source provides them." },
            { title: "Roots and binyanim", description: "Keep the Hebrew root, binyan, learner-facing infinitive, and full entry together." },
            { title: "Past, present, future, and more", description: "Review person, number, and gender forms plus imperatives and the infinitive." },
            { title: "Transliteration and pronunciation", description: "Use learner-friendly romanization and listen with native audio when available or on-device speech fallback." },
        ],
        faq: [
            { question: "Can I search Hebrew without niqqud?", answer: "Yes. Verbik normalizes niqqud-free searches and recognizes common Hebrew spelling and apostrophe variants." },
            { question: "Does Verbik show Hebrew roots and binyanim?", answer: "Yes. Verb entries show the root and binyan when source data is available, followed by past, present, future, imperative, and infinitive forms." },
            { question: "How many Hebrew entries are included?", answer: "Verbik 1.10.0 includes 30,912 Hebrew entries. The 300 most common words have complete entries for free." },
        ],
    },
];

export function getDictionaryPage(slug: string): DictionaryPageConfig | undefined {
    return dictionaryPages.find((page) => page.slug === slug);
}
