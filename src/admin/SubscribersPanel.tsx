import { useMemo, useState } from "react";
import { Check, Copy, Mail, Search, Trash2 } from "lucide-react";
import { deleteSubscriber, downloadCsv, formatDate, type SubscriberRecord } from "../lib/store";

export default function SubscribersPanel({ subscribers }: { subscribers: SubscriberRecord[] }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const filtered = useMemo(() => subscribers.filter((subscriber) => `${subscriber.email} ${subscriber.language}`.toLowerCase().includes(query.toLowerCase())), [subscribers, query]);
  const copyEmails = async () => {
    try {
      await navigator.clipboard.writeText(filtered.map((subscriber) => subscriber.email).join(", "));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-col gap-3 border-b border-slate-100 p-4 md:flex-row"><label className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search subscriber emails or language..." className="h-11 w-full rounded-xl border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-orange-400" /></label><button onClick={copyEmails} disabled={!filtered.length} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}{copied ? "Copied!" : "Copy emails"}</button><button onClick={() => downloadCsv("zanzibar3d-subscribers.csv", filtered.map(({ id, email, language, createdAt, demo }) => ({ id, email, language, createdAt, demo: demo ? "DEMO" : "" })))} disabled={!filtered.length} className="h-11 rounded-xl bg-orange-500 px-4 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-50">Export CSV</button></div>{filtered.length ? <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr>{["Email", "Language", "Date", "Actions"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead><tbody>{filtered.map((subscriber) => <tr key={subscriber.id} className="border-t border-slate-100"><td className="px-5 py-4 font-bold">{subscriber.email} {subscriber.demo && <span className="ml-1 rounded bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-600">DEMO</span>}</td><td className="px-5 py-4 uppercase text-slate-600">{subscriber.language}</td><td className="px-5 py-4 text-slate-600">{formatDate(subscriber.createdAt)}</td><td className="px-5 py-4"><div className="flex gap-2"><a aria-label={`Email ${subscriber.email}`} href={`mailto:${subscriber.email}`} className="rounded-lg p-2 text-sky-700 hover:bg-sky-50"><Mail className="h-4 w-4" /></a><button aria-label={`Delete ${subscriber.email}`} onClick={() => { if (window.confirm(`Delete ${subscriber.email} from subscribers?`)) deleteSubscriber(subscriber.id); }} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button></div></td></tr>)}</tbody></table></div> : <p className="px-5 py-12 text-center text-sm text-slate-500">Hakuna subscribers bado / No subscribers yet</p>}<div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">Showing {filtered.length} of {subscribers.length} subscribers</div></section>;
}
