import Link from "next/link";
import { buildPageMetadata } from "../../config/metadata";
import { plans, pricingNote } from "../../config/product";
import { apps } from "../../config/apps";

export const metadata = buildPageMetadata({
    title: "Hebrew dictionary pricing – Free and Verbik Pro",
    description: "Compare free Hebrew entries with Verbik Pro. See US monthly and yearly prices, Daily Practice, games, trial eligibility and how to restore purchases.",
    path: "/pricing",
});

export default function Pricing() {
    return <article className="container pb-20">
        <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-bold text-zinc-900 sm:text-5xl">How much does Verbik cost?</h1>
            <p className="my-6 text-lg">Download Verbik: Hebrew Verbs for free and close the plans screen to explore 300 complete entries. Choose Pro for the full Hebrew dictionary, Daily Practice and games.</p>
            <table className="w-full table-fixed text-left text-sm sm:text-base">
                <caption className="pb-4 text-left font-semibold">US App Store plans · December 22, 2026</caption>
                <thead><tr className="bg-[#F1ECFF] text-[#5A00F5]">{["Feature", "Free", "Verbik Pro"].map(label => <th key={label} scope="col" className="p-2 break-words sm:p-4">{label}</th>)}</tr></thead>
                <tbody>{plans.map(([label, free, pro]) => <tr className="border-b border-zinc-200" key={label}>
                    <th scope="row" className="p-2 break-words text-zinc-900 sm:p-4">{label}</th>
                    <td className="p-2 break-words sm:p-4">{free}</td><td className="p-2 break-words sm:p-4">{pro}</td>
                </tr>)}</tbody>
            </table>
            <p className="my-6">{pricingNote}</p>
            <a rel="noreferrer" className="inline-block rounded-full bg-black px-6 py-3 font-semibold text-white" href={apps[0].campaignUrl}>View on the App Store</a>
            <h2 className="mt-10 mb-3 text-2xl font-bold text-zinc-900">Which plan fits my study routine?</h2>
            <p>Start free if you’re learning common words. If you want to review unfamiliar verbs from class every day, try the <Link className="underline" href="/hebrew-verb-dictionary#practice">five-form exercise</Link> first. The app adds personalized practice with Pro.</p>
            <h2 className="mt-10 mb-3 text-2xl font-bold text-zinc-900">Already paid?</h2>
            <p>Open More and tap Restore Purchases with the Apple Account you used to buy Verbik. <Link className="underline" href="/help#pro">See trial, renewal and cancellation help</Link>.</p>
        </div>
    </article>;
}
