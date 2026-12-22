export const SUPPORTED_SITE_LOCALES = ["en"] as const;
export type SiteLocale = (typeof SUPPORTED_SITE_LOCALES)[number];

export interface AppConfig {
    slug: string;
    appName: string;
    tagline: string;
    description: string;
    accentColor: string;
    accentColorLight: string;
    accentGradient: { from: string; via?: string; to: string };
    iconSymbol: string;
    heroFloatingIcons?: string[];
    iconImage: string;
    heroWallpaper: string;
    cardWallpaper: string;
    heroPreview: string;
    galleryImages: string[];
    cardSize: "hero" | "secondary" | "standard";
    features: Array<{ icon: string; title: string; body: string }>;
    steps?: Array<{ title: string; description: string }>;
    detailFeatures?: Array<{
        title: string;
        description: string;
        imageAlt: string;
        imageSrc: string;
    }>;
    painPoints?: string[];
    solutions?: string[];
    socialProof?: {
        userCount: string;
        testimonials: Array<{ quote: string; author: string }>;
    };
    appStoreUrl: string;
    campaignUrl: string;
    privacyMessage?: string;
    faqItems?: Array<{ question: string; answer: string }>;
}

export interface SiteUiCopy {
    hero: {
        overviewLabel: string;
        appIconAlt: string;
        heroPreviewAlt: string;
        sidePreviewAlt: string;
        panelPreviewAlt: string;
    };
    workflow: {
        badge: string;
        title: string;
        subtitle: string;
    };
    downloadCta: {
        eyebrow: string;
        title: string;
        subtitle: string;
        buttonLabel: string;
        /** Home page only: the language pages keep the shared subtitle. */
        homeSubtitle: string;
    };
}

const SITE_UI_COPY: Record<SiteLocale, SiteUiCopy> = {
    en: {
        hero: {
            overviewLabel: "Hebrew verbs",
            appIconAlt: "{{appName}} icon",
            heroPreviewAlt: "{{appName}} hero preview",
            sidePreviewAlt: "{{appName}} iPhone preview {{index}}",
            panelPreviewAlt: "{{appName}} preview panel {{index}}",
        },
        workflow: {
            badge: "Workflow",
            title: "How it works",
            subtitle: "A clean, three-step flow designed to get value in under a minute.",
        },
        downloadCta: {
            eyebrow: "Get Started",
            title: "Ready to try {{appName}}?",
            subtitle: "Search Hebrew forms and save words to practice. No account required.",
            buttonLabel: "Download on the App Store",
            homeSubtitle: "Look up Hebrew words, see every tense, and practice what you want to remember. No account required.",
        },
    },
};

export const apps: AppConfig[] = [
    {
        slug: "verbik",
        appName: "Verbik",
        tagline: "Your shortcut to better Hebrew.",
        description:
            "Look up Hebrew words and verb forms, see how they work, and practice what you want to remember. Verbik brings a Hebrew dictionary, conjugation tables, and vocabulary practice together on iPhone and iPad.",
        accentColor: "#5A00F5",
        accentColorLight: "#F1ECFF",
        accentGradient: { from: "#003B82", via: "#3405AD", to: "#590EDE" },
        iconSymbol: "character.book.closed.fill",
        heroFloatingIcons: [
            "character.book.closed.fill",
            "text.magnifyingglass",
            "textformat.abc",
            "speaker.wave.2",
            "star",
            "lock.shield",
        ],
        iconImage: "/app-icons/verbik.png",
        heroWallpaper: "/apps/verbik/hero-background-hebrew.svg",
        cardWallpaper: "/apps/verbik/hero-background-hebrew.svg",
        heroPreview: "/apps/verbik/store-he-01-every-tense.jpg",
        galleryImages: [
            "/apps/verbik/store-he-01-every-tense.jpg",
            "/apps/verbik/store-he-02-search.jpg",
            "/apps/verbik/store-he-03-favorites.jpg",
            "/apps/verbik/store-he-04-practice.jpg",
        ],
        cardSize: "standard",
        features: [
            {
                icon: "text.magnifyingglass",
                title: "Search the form. Find the word.",
                body: "Search Hebrew with or without vowel marks, use transliteration, or enter an English meaning. Look up a conjugated form to find its dictionary entry and see which form matched.",
            },
            {
                icon: "textformat.abc",
                title: "One verb. Every tense.",
                body: "Explore conjugations, roots, and verb patterns. See forms by tense, person, and gender, with transliteration and pronunciation.",
            },
            {
                icon: "speaker.wave.2",
                title: "Read Hebrew with confidence.",
                body: "Vowel marks and transliteration help you sound out unfamiliar words. Tap to hear how each word is pronounced.",
            },
            {
                icon: "star",
                title: "Practice your words.",
                body: "Save words to your favorites, then review them with Cards, match words in Pairs, or test your recall in Rush rounds.",
            },
            {
                icon: "lock.shield",
                title: "Look it up. Even offline.",
                body: "The core dictionary, grammar, and practice work offline after access is verified. No account or in-app ads. Optional native-speaker audio needs an internet connection.",
            },
            {
                icon: "character.book.closed.fill",
                title: "Five words a day.",
                body: "Daily Practice in Verbik Pro picks five words at your level. Words you look up or miss in a game can come back the next day.",
            },
        ],
        steps: [
            {
                title: "Search the form you saw",
                description: "Type Hebrew with or without vowel marks, a transliteration like diber, or an English meaning.",
            },
            {
                title: "See the whole verb",
                description: "Get the infinitive, root, and verb pattern, with every tense laid out by person and gender.",
            },
            {
                title: "Save it and practice",
                description: "Add the word to your favorites, then review it in Cards, Pairs, and Rush.",
            },
        ],
        detailFeatures: [
            {
                title: "Find the verb behind the form",
                description: "Type the form you saw, like diber, and Verbik finds the verb it belongs to, לדבר. It also shows which form matched: past tense, he.",
                imageAlt: "Verbik Hebrew search on iPhone",
                imageSrc: "/apps/verbik/app-he-search-framed.png",
            },
            {
                title: "Every tense at a glance",
                description: "Past, present, and future forms laid out by person and gender, with vowel marks, transliteration, the root, and the verb pattern at the top.",
                imageAlt: "Verbik Hebrew verb table on iPhone",
                imageSrc: "/apps/verbik/hero-he-center.png",
            },
        ],
        painPoints: [
            "A conjugated Hebrew form doesn't show up when you look it up",
            "Hebrew without vowel marks is hard to sound out",
            "Roots, verb patterns, and conjugation tables are spread across different sites",
            "A new word is easy to forget after one lookup",
        ],
        solutions: [
            "Search any form, with or without vowel marks, and see which form matched",
            "See vowel marks, transliteration, and pronunciation for each word",
            "Keep a verb's root, pattern, and every tense in one place",
            "Save favorites and practice them with Cards, Pairs, and Rush",
        ],
        faqItems: [
            {
                question: "Can I search Hebrew without vowel marks?",
                answer: "Yes. Search Hebrew with or without vowel marks, use transliteration, or enter an English meaning. You can also search a conjugated form, and Verbik shows which form matched.",
            },
            {
                question: "Does Verbik show roots and verb patterns?",
                answer: "Yes. Verb entries show the root and verb pattern, with forms by tense, person, and gender, plus transliteration and pronunciation.",
            },
            {
                question: "How does practice work?",
                answer: "Save words to your favorites, then review them with Cards, match words in Pairs, or test your recall in Rush. You can practice from your favorites or choose common words for a quick session.",
            },
            {
                question: "Does Verbik work offline?",
                answer: "Yes. The core dictionary, grammar, and practice work offline after access is verified. Optional native-speaker audio needs an internet connection.",
            },
            {
                question: "How much does Verbik cost?",
                answer: "Verbik is free to download, and the 300 most common Hebrew words are free with complete entries. Verbik Pro unlocks every word and the practice games, with a monthly or annual subscription. Any eligible free trial and the renewal price are shown before purchase. Existing lifetime purchases keep full access.",
            },
            {
                question: "Does Verbik include other languages?",
                answer: "Verbik focuses on Modern Hebrew. As of version 1.10.0, the Spanish, Russian, Italian, French and Portuguese dictionaries have been discontinued. You can still choose a translation language.",
            },
            {
                question: "Does Verbik require an account?",
                answer: "No account is required, and there are no in-app ads. Core dictionary features run on your device. Verbik uses privacy-restricted AppsFlyer analytics to measure app usage and purchases; see the privacy policy for what is collected and how it is limited.",
            },
        ],
        appStoreUrl: "https://apps.apple.com/us/app/verbik-hebrew-verbs/id6788358735",
        campaignUrl: "https://apps.apple.com/app/apple-store/id6788358735?pt=128152731&ct=verbik_web&mt=8",
        privacyMessage: "The Hebrew dictionary, grammar, and practice work offline. No account or in-app ads. See our privacy policy for analytics details.",
    },
];

export function getSiteUiCopy(_locale: SiteLocale = "en"): SiteUiCopy {
    return SITE_UI_COPY.en;
}

export function getAppBySlug(slug: string, _locale: SiteLocale = "en"): AppConfig | undefined {
    return apps.find((candidate) => candidate.slug === slug);
}
