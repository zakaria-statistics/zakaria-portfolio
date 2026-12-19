import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import PostList from "@/components/PostList";
import Pipeline from "@/components/Pipeline";
import TerminalWindow from "@/components/TerminalWindow";
import { courses, earlierWork, education, hero, lab, learning, projects, site, work } from "@/data/content";

const link = "text-cyan underline decoration-border underline-offset-4 hover:text-green hover:decoration-green transition-colors";

function Section({ id, title, command, heading, children }: { id: string; title: string; command: string; heading: string; children: ReactNode }) {
  return (
    <section id={id} className="pt-14 sm:pt-20">
      <TerminalWindow title={`zakaria: ${title}`} command={command}>
        <h2 className="text-purple font-bold text-xl sm:text-2xl"># {heading}</h2>
        {children}
      </TerminalWindow>
    </section>
  );
}

function Links() {
  return (
    <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
      <a className="rounded bg-green px-5 py-2.5 font-bold text-bg hover:bg-cyan transition-colors" href={`mailto:${site.email}`}>Email me</a>
      <a className={link} href={site.linkedin}>LinkedIn</a>
      <a className={link} href={site.github}>GitHub</a>
    </p>
  );
}

function Branch({ last = false }: { last?: boolean }) {
  return <span className="text-text-dim shrink-0" aria-hidden="true">{last ? "└──" : "├──"}</span>;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pb-20">
        <section id="hero" className="pt-10 sm:pt-16">
          <TerminalWindow title="zakaria: whoami" command="whoami" typed>
            <h1 className="text-3xl sm:text-5xl font-bold text-green tracking-tight">{site.name}</h1>
            <p className="mt-3 text-lg sm:text-xl text-blue">{site.role}</p>
            <p className="mt-8 text-xl sm:text-2xl leading-snug max-w-[34ch] sm:max-w-[44ch] text-balance">{hero.headline}</p>
            <p className="mt-5 max-w-[68ch] text-text-dim">{hero.intro}</p>
            <dl className="mt-7 space-y-1">
              {hero.facts.map((f) => (
                <div key={f.key}>
                  <dt className="inline text-yellow">{f.key}</dt>
                  <span className="text-text-dim" aria-hidden="true">=</span>
                  <dd className="inline text-orange">&quot;{f.value}&quot;</dd>
                </div>
              ))}
            </dl>
            <Links />
          </TerminalWindow>
        </section>

        <Section id="release" title="release" command="./release --explain" heading="How a release moves">
          <p className="mt-3 mb-8 text-text-dim">Pick a stage to see what happens there and which tools I use.</p>
          <Pipeline />
        </Section>

        <Section id="work" title="work" command="cat /var/log/career.log" heading="Work">
          <h3 className="mt-5 text-green font-bold text-xl">{work.company}</h3>
          <p className="mt-1"><span className="text-yellow">[{work.period}]</span> <span className="text-blue">{work.role}</span></p>
          <p className="mt-4 max-w-[68ch] text-text-dim">{work.intro}</p>
          <div className="mt-8 space-y-9 border-l-2 border-border pl-5 sm:pl-7">
            {work.projects.map((p) => (
              <article key={p.title}>
                <h4 className="text-cyan font-bold text-lg">{p.title}</h4>
                <p className="mt-2 max-w-[68ch] text-text-dim">{p.problem}</p>
                <p className="mt-2 max-w-[68ch]">{p.part}</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm" aria-label="Tools">
                  {p.tools.map((t) => <li key={t} className="rounded border border-border bg-surface-light px-2 py-0.5 text-cyan">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="mt-14 text-green font-bold text-xl">{earlierWork.company}</h3>
          <p className="mt-1"><span className="text-yellow">[{earlierWork.period}]</span> <span className="text-blue">{earlierWork.role}</span></p>
          <ul className="mt-4 space-y-2 max-w-[72ch]">
            {earlierWork.points.map((t, i) => <li key={t} className="flex gap-2"><Branch last={i === earlierWork.points.length - 1} />{t}</li>)}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm" aria-label="Tools">
            {earlierWork.tools.map((t) => <li key={t} className="rounded border border-border bg-surface-light px-2 py-0.5 text-cyan">{t}</li>)}
          </ul>
        </Section>

        <Section id="homelab" title="homelab" command="tree ~/homelab" heading="The platform I run at home">
          <p className="mt-3 max-w-[68ch] text-text-dim">{lab.intro}</p>
          <ul className="mt-7 space-y-3">
            <li><strong className="text-green">Proxmox server</strong>
              <ul className="mt-2 space-y-3">
                <li className="flex gap-2"><Branch />
                  <div><strong className="text-blue">Kubernetes cluster</strong> <span className="text-text-dim">(one control plane, two workers)</span>
                    <ul className="mt-2 space-y-2 sm:space-y-1">
                      {lab.cluster.map((g, i) => (
                        <li key={g.name} className="flex gap-2"><Branch last={i === lab.cluster.length - 1} />
                          <span className="sm:flex"><span className="block sm:w-40 text-yellow">{g.name.toLowerCase()}</span>{g.items.join(", ")}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li className="flex gap-2"><Branch /><span><strong className="text-blue">GPU virtual machine</strong> <span className="text-text-dim">(speech and language model experiments)</span></span></li>
                <li className="flex gap-2"><Branch last /><span><strong className="text-blue">Network storage</strong> <span className="text-text-dim">(files shared with my phone and laptop)</span></span></li>
              </ul>
            </li>
            <li><strong className="text-green">Cloudflare</strong> <span className="text-text-dim">(DNS, certificate checks and encrypted daily backups)</span></li>
          </ul>
        </Section>

        <Section id="projects" title="projects" command="ls ~/projects" heading="Code you can read">
          <p className="mt-3 max-w-[68ch] text-text-dim">These are personal and learning projects. Client code stays private.</p>
          <ul className="mt-7 divide-y divide-border border-y border-border">
            {projects.map((p) => (
              <li key={p.name} className="py-5 grid gap-x-8 gap-y-1 md:grid-cols-[14rem_1fr]">
                <a className={`${link} font-bold justify-self-start self-start`} href={`${site.github}/${p.name}`}>{p.name}</a>
                <div><p>{p.text}</p><p className="mt-1 text-sm text-text-dim">{p.tools}</p></div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="blog" title="blog" command="ls ~/blog" heading="Problems I solved at home">
          <PostList />
        </Section>

        <Section id="learning" title="learning" command="cat learning.md" heading="What I’m learning">
          <p className="mt-3 max-w-[68ch] text-text-dim">{learning.intro}</p>
          <ul className="mt-6 space-y-1">
            {learning.topics.map((t) => (
              <li key={t.name}>
                <span className={t.state === "done" ? "text-green" : "text-yellow"} aria-hidden="true">{t.state === "done" ? "[x]" : "[ ]"}</span>{" "}
                {t.name} {t.state === "now" ? <span className="text-yellow">(learning now)</span> : <span className="sr-only">(done)</span>}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-yellow font-bold">Education</h3>
              {education.map((e) => <p key={e.title} className="mt-3">{e.title}<br /><span className="text-sm text-text-dim">{e.place}, {e.year}</span></p>)}
            </div>
            <div>
              <h3 className="text-yellow font-bold">Courses</h3>
              <ul className="mt-3 space-y-1 text-sm text-text-dim">{courses.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title="contact" command="mail zakaria" heading="Hiring, or want to compare notes?">
          <p className="mt-3 max-w-[68ch] text-text-dim">I’m looking for DevSecOps, cloud and platform roles.</p>
          <Links />
        </Section>
      </main>
    </>
  );
}
