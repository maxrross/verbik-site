import Link from "next/link";
import { buildPageMetadata } from "../../config/metadata";
import { studio } from "../../config/studio";

export const metadata = buildPageMetadata({
    title: "About Verbik and its Hebrew dictionary",
    description: "Who makes Verbik, what it covers, how to check a Hebrew verb form and where to report a dictionary error.",
    path: "/about",
});

export default function About() {
    return <article className="container pb-20">
        <div className="mx-auto max-w-3xl space-y-5 text-lg">
            <h1 className="text-4xl font-bold text-zinc-900 sm:text-5xl">About Verbik</h1>
            <p>{studio.developerName} publishes Verbik, a Modern Hebrew dictionary and practice app for iPhone and iPad. It runs on iOS 17 or iPadOS 17 and later. You can look up a word without creating an account.</p>
            <h2 className="pt-5 text-2xl font-bold text-zinc-900">When is Verbik useful?</h2>
            <p>When a word in a message looks unfamiliar, search the form as written. Compare the matching entry with the sentence, then save the word for review. <Link href="/hebrew-verb-dictionary#practice" className="underline">Try five verb forms</Link> or <Link href="/pricing" className="underline">check free access</Link>.</p>
            <h2 className="pt-5 text-2xl font-bold text-zinc-900">What can a dictionary miss?</h2>
            <p>Without vowel marks, <bdi lang="he">רוצה</bdi> can read as rotze or rotza. In <bdi lang="he">הוא רוצה</bdi> (he wants), read rotze. In <bdi lang="he">היא רוצה</bdi> (she wants), read rotza. A single word can’t settle the reading on its own.</p>
            <p>Use a dedicated translation tool for whole sentences, a course for structured lessons or a Biblical Hebrew lexicon for ancient texts. Optional native recordings need a connection.</p>
            <h2 className="pt-5 text-2xl font-bold text-zinc-900">How can I flag a mistake?</h2>
            <p>Entries combine lexical sources with Verbik’s spelling and search rules. Follow the <Link className="underline" href="/help#corrections">correction steps</Link> with the form, suggested reading and a reference if available. Leave private messages out of your example.</p>
            <p><Link href="/help#contact" className="underline">Contact Grove LLC</Link> · <Link href="/privacy" className="underline">Privacy and data use</Link></p>
        </div>
    </article>;
}
