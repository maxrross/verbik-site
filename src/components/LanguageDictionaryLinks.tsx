import Link from "next/link";

export function LanguageDictionaryLinks() {
    return (
        <section id="dictionaries" className="container py-12 text-center">
            <div className="rounded-3xl bg-[#F1ECFF] px-5 py-12">
                <p className="mb-4 font-semibold text-[#5A00F5]">Free Hebrew practice</p>
                <h2 className="text-3xl font-bold text-zinc-900 md:text-5xl">Which verb is hiding in <bdi lang="he">כתבתי</bdi>?</h2>
                <p className="mx-auto my-6 max-w-xl text-lg">Find the infinitive behind five Hebrew words. See how the endings change who did what.</p>
                <Link className="inline-block rounded-full bg-[#5A00F5] px-6 py-3 font-semibold text-white" href="/hebrew-verb-dictionary#practice">Try five forms</Link>
            </div>
        </section>
    );
}
