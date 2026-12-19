import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import TerminalWindow from "@/components/TerminalWindow";
import { caseStudies } from "@/data/case-studies";
import { site, work } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const url = `/work/${slug}`;
  return {
    title: `${study.title}, ${site.name}`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { title: study.title, description: study.summary, url, type: "article" },
  };
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-purple font-bold text-xl"># {title}</h2>
      <div className="mt-4 space-y-3 max-w-[72ch]">{children}</div>
    </section>
  );
}

function Items({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t, i) => (
        <li key={t} className="flex gap-2">
          <span className="text-text-dim shrink-0" aria-hidden="true">{i === items.length - 1 ? "└──" : "├──"}</span>{t}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const link = "text-cyan underline decoration-border underline-offset-4 hover:text-green hover:decoration-green transition-colors";
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 pb-20">
        <TerminalWindow title={`zakaria: work/${slug}`} command={`cat ~/work/${slug}.md`}>
          <h1 className="text-3xl sm:text-4xl font-bold text-green max-w-[28ch] text-balance">{study.title}</h1>
          <p className="mt-5 max-w-[68ch] text-lg">{study.summary}</p>
          <dl className="mt-6 space-y-1">
            <div><dt className="inline text-yellow">where</dt><span className="text-text-dim">=</span><dd className="inline text-orange">&quot;{work.company}, for a large retail client&quot;</dd></div>
            <div><dt className="inline text-yellow">status</dt><span className="text-text-dim">=</span><dd className="inline text-orange">&quot;{study.status}&quot;</dd></div>
          </dl>
          <Part title="The problem">{study.problem.map((t) => <p key={t}>{t}</p>)}</Part>
          <Part title="What I did"><Items items={study.contribution} /></Part>
          <Part title="How it works">
            <figure>
              <pre tabIndex={0} className="overflow-x-auto rounded-lg border border-border bg-bg p-5 text-xs sm:text-sm leading-normal">{study.diagram.text}</pre>
              <figcaption className="mt-3 text-sm text-text-dim">{study.diagram.caption}</figcaption>
            </figure>
          </Part>
          <Part title="Decisions that mattered">
            {study.decisions.map((d) => (
              <div key={d.title} className="pt-2"><h3 className="text-green font-bold">{d.title}</h3><p className="mt-1">{d.text}</p></div>
            ))}
          </Part>
          <Part title="Limits"><Items items={study.limits} /></Part>
          <Part title="Tools">
            <ul className="flex flex-wrap gap-2 text-sm">
              {study.tools.map((t) => <li key={t} className="rounded border border-border bg-surface-light px-2 py-0.5 text-cyan">{t}</li>)}
            </ul>
          </Part>
          <p className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6">
            <Link className={link} href="/#work">All work</Link>
            <Link className={link} href={`/work/${next.slug}`}>Next: {next.title}</Link>
          </p>
        </TerminalWindow>
      </main>
    </>
  );
}
