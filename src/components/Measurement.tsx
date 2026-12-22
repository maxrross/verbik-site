"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const pages: Record<string, string> = {
    "/": "home", "/hebrew-verb-dictionary": "dictionary", "/help": "help",
    "/about": "about", "/pricing": "pricing", "/privacy": "privacy", "/terms": "terms",
};

function source() {
    const campaign = new URLSearchParams(location.search).get("utm_source");
    if (campaign && ["youtube", "instagram", "grove"].includes(campaign)) return campaign;
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return "internal";
    if (/^(www\.)?google\.[a-z.]+$/.test(host)) return "google";
    for (const domain of ["bing.com", "duckduckgo.com", "chatgpt.com", "chat.openai.com", "perplexity.ai", "claude.ai", "gemini.google.com", "copilot.microsoft.com", "youtube.com", "instagram.com", "trygrove.dev"]) {
        if (host === domain || host.endsWith("." + domain)) return domain.split(".")[0];
    }
    return "referral";
}

// Count requests by path in hosting traffic reports. No query strings, cookies or exercise data.
export function measure(event: "view" | "start" | "finish" | "store") {
    const page = Object.hasOwn(pages, location.pathname) ? pages[location.pathname] : null;
    if (location.hostname !== "verbik.app" || !page || navigator.doNotTrack === "1" ||
        ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
    void fetch(`/metrics/${event}/${page}/${source()}`, {
        method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
    }).catch(() => {});
}

export function Measurement() {
    const path = usePathname();
    useEffect(() => {
        measure("view");
        function click(event: MouseEvent) {
            const link = event.target instanceof Element && event.target.closest("a");
            if (link && link.hostname === "apps.apple.com") measure("store");
        }
        document.addEventListener("click", click, true);
        return () => document.removeEventListener("click", click, true);
    }, [path]);
    return null;
}
