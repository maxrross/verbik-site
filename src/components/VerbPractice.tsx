"use client";

import { useState } from "react";
import Link from "next/link";
import { measure } from "./Measurement";

const verbs = [
    { word: "כָּתַבְתִּי", choices: [4,0,1], sound: "katavti", meaning: "I wrote", base: "לכתוב", root: "כ־ת־ב", pattern: "Pa’al", clue: "The ending תי marks “I” in the past. Compare כתבנו (katavnu), “we wrote.”" },
    { word: "לוֹמֶדֶת", choices: [2,4,1], sound: "lomedet", meaning: "learning (f. sg.)", base: "ללמוד", root: "ל־מ־ד", pattern: "Pa’al", clue: "A woman can say אני לומדת, “I’m learning.” With היא, the same form means “she’s learning.”" },
    { word: "דִּיבַּרְנוּ", choices: [2,0,3], sound: "dibarnu", meaning: "we spoke", base: "לדבר", root: "ד־ב־ר", pattern: "Pi’el", clue: "The ending נו marks “we” in the past. Compare דיברתי (dibarti), “I spoke.”" },
    { word: "וְאָכַלְתִּי", choices: [1,0,3], sound: "ve’akhalti", meaning: "and I ate", base: "לאכול", root: "א־כ־ל", pattern: "Pa’al", clue: "Separate the initial ו meaning “and” from אכלתי, “I ate.” The final תי tells you who ate." },
    { word: "יַזְמִין", choices: [3,4,2], sound: "yazmin", meaning: "he will order or invite", base: "להזמין", root: "ז־מ־נ", pattern: "Hif’il", clue: "Look at the next word. יזמין קפה means “he will order coffee.” יזמין חבר means “he will invite a friend.”" },
];

export function VerbPractice() {
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState("");
    const [score, setScore] = useState(0);
    const item = verbs[index];
    const finished = !!picked && index === verbs.length - 1;
    function choose(answer: string) {
        if (picked) return;
        if (!index) measure("start");
        if (index === verbs.length - 1) measure("finish");
        setPicked(answer);
        if (answer === item.base) setScore(n => n + 1);
    }
    return (
        <section id="practice" className="container scroll-mt-6 py-10">
            <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">Can you find the Hebrew infinitive?</h2>
                <p className="my-4">Try five forms for free. Look for the root letters, then choose the dictionary form. Each answer explains a clue you can use next time.</p>
                <div className="rounded-3xl bg-[#F1ECFF] p-5 text-center sm:p-9">
                    <div aria-live="polite" aria-atomic="true">
                        <strong className="text-sm text-[#5A00F5]">Form {index + 1} of {verbs.length}</strong>
                        <p lang="he" dir="rtl" className="my-5 text-5xl font-semibold text-zinc-900">{item.word}</p>
                        <p>{item.sound} · {item.meaning}</p>
                    </div>
                    <div className="my-5 grid grid-cols-3 gap-2 sm:gap-4">
                        {item.choices.map(n => {
                            const answer = verbs[n].base;
                            return <button key={answer} type="button" lang="he" dir="rtl" disabled={!!picked}
                                className={`min-h-14 cursor-pointer rounded-xl text-lg font-semibold shadow-outline sm:text-2xl disabled:cursor-default ${picked && answer === item.base ? "bg-[#5A00F5] text-white" : "bg-white text-zinc-900"}`}
                                onClick={() => choose(answer)}>{answer}</button>;
                        })}
                    </div>
                    <div role="status">
                        {picked && <>
                            <p className="font-bold text-zinc-900">{picked === item.base ? "Correct!" : "The answer is"} <bdi lang="he">{item.base}</bdi> · <bdi lang="he">{item.root}</bdi> · {item.pattern}</p>
                            <p className="mx-auto mt-2 max-w-xl">{item.clue}</p>
                            {finished && <p className="mt-4 font-semibold">You got {score} of 5. Try a new set each day with Verbik Pro.</p>}
                        </>}
                    </div>
                    {picked && <button type="button" className="mt-5 cursor-pointer rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white" onClick={() => {
                        setPicked(""); setIndex(finished ? 0 : index + 1);
                        if (finished) setScore(0);
                    }}>{finished ? "Try again" : "Next form"}</button>}
                </div>
                <p className="mt-5">These five examples run in your browser. For other words, search in the app. <Link className="font-semibold underline" href="/pricing">Compare free and Pro</Link>.</p>
                <h3 className="mt-12 text-2xl font-bold text-zinc-900">How do you get from a form to its root?</h3>
                <p className="my-4">In כתבתי, set aside the past ending תי to see כ־ת־ב. That shortcut has limits. In יזמין the first letter belongs to the future form, and the infinitive להזמין begins with ה. Check both the root and the pattern.</p>
                <table className="w-full text-left text-sm sm:text-base">
                    <caption className="pb-3 text-left font-semibold">Five Modern Hebrew verb forms with vowel marks</caption>
                    <thead><tr>{["Form", "Infinitive", "Root", "Pattern"].map(label => <th scope="col" key={label} className="py-3">{label}</th>)}</tr></thead>
                    <tbody>{verbs.map(row => <tr className="border-t border-zinc-200" key={row.word}>
                        <th scope="row" className="py-4 font-normal"><bdi className="text-lg font-semibold" lang="he">{row.word}</bdi><br/>{row.sound}</th>
                        <td lang="he" dir="rtl">{row.base}</td><td lang="he" dir="rtl">{row.root}</td><td>{row.pattern}</td>
                    </tr>)}</tbody>
                </table>
            </div>
        </section>
    );
}
