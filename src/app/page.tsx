import Pipeline from "@/components/Pipeline";
import Window from "@/components/Window";
import { courses, education, hero, lab, learning, projects, site, work } from "@/data/content";

const stateLabel: Record<string, string> = { done: "Done", now: "Learning now" };

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a className="nav-name" href="#top">{site.name}</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#homelab">Homelab</a>
          <a href="#projects">Projects</a>
          <a href="#learning">Learning</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <h1>{hero.headline}</h1>
          <p className="lead">{hero.intro}</p>
          <p className="actions">
            <a className="button" href={`mailto:${site.email}`}>Email me</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
          </p>
          <Pipeline />
        </section>

        <section id="work">
          <h2>Work at {work.company}</h2>
          <p className="meta">{work.role}, {work.period}</p>
          <p className="lead">{work.intro}</p>
          <div className="jobs">
            {work.projects.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <div>
                  <p>{p.problem}</p>
                  <p>{p.part}</p>
                  <p className="meta">{p.tools.join(", ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="homelab">
          <h2>The platform I run at home</h2>
          <p className="lead">{lab.intro}</p>
          <Window title="Homelab">
            <div className="lab">
              <div className="lab-edge">
                <strong>Cloudflare</strong>
                <span>DNS, certificate checks and encrypted daily backups</span>
              </div>
              <div className="lab-host">
                <p><strong>Proxmox server</strong></p>
                <div className="lab-cluster">
                  <p><strong>Kubernetes cluster</strong> <span>one control plane, two workers</span></p>
                  <dl>
                    {lab.cluster.map((g) => (
                      <div key={g.name}><dt>{g.name}</dt><dd>{g.items.join(", ")}</dd></div>
                    ))}
                  </dl>
                </div>
                <div className="lab-side">
                  <div><strong>GPU virtual machine</strong><span>speech and language model experiments</span></div>
                  <div><strong>Network storage</strong><span>files shared with my phone and laptop</span></div>
                </div>
              </div>
            </div>
          </Window>
        </section>

        <section id="projects">
          <h2>Code you can read</h2>
          <p className="lead">These are personal and learning projects. Client code stays private.</p>
          <Window title="Projects">
            <ul className="files">
              {projects.map((p) => (
                <li key={p.name}>
                  <a href={`${site.github}/${p.name}`}>{p.name}</a>
                  <p>{p.text}</p>
                  <span>{p.tools}</span>
                </li>
              ))}
            </ul>
          </Window>
        </section>

        <section id="learning">
          <h2>What I’m learning</h2>
          <p className="lead">{learning.intro}</p>
          <ol className="topics">
            {learning.topics.map((t) => (
              <li key={t.name} data-state={t.state}><span>{t.name}</span><em>{stateLabel[t.state]}</em></li>
            ))}
          </ol>
          <div className="school">
            <div>
              <h3>Education</h3>
              {education.map((e) => <p key={e.title}>{e.title}<br /><span>{e.place}, {e.year}</span></p>)}
            </div>
            <div>
              <h3>Courses</h3>
              <ul>{courses.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Hiring, or want to compare notes?</h2>
          <p className="lead">I’m looking for DevSecOps, cloud and platform roles. I work in English and French.</p>
          <p className="actions">
            <a className="button" href={`mailto:${site.email}`}>Email me</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <a href={site.blog}>Blog</a>
          </p>
        </section>
      </main>
    </>
  );
}
