import ContactForm from "@/components/ContactForm";
import LiveStatus from "@/components/LiveStatus";
import Reveal from "@/components/Reveal";
import Spine from "@/components/Spine";
import Typing from "@/components/Typing";
import { autres, automatisations, etapes, outils, parcours, phares, profil } from "@/lib/data";

function Titre({ lignes, gris }: { lignes: string[]; gris?: boolean }) {
  return (
    <h2 className={`stage-title${gris ? " is-muted" : ""}`}>
      {lignes[0]}
      <br />
      {lignes[1]}
    </h2>
  );
}

function Noeud({ etat }: { etat: "fait" | "en-cours" | "a-venir" }) {
  return (
    <div className="stage-node">
      <span className={`node node--${etat}`} />
    </div>
  );
}

const hauteurs = [40, 55, 48, 62, 58, 70, 66, 74, 69, 78, 72, 81, 77, 84, 80, 86, 83, 88, 85, 90, 87, 93, 91, 96];

export default function Page() {
  const { init, build, test, deploy, monitor, next } = parcours;

  return (
    <main>
      <Reveal />

      {/* ───────── HERO ───────── */}
      <section className="hero">
        <header className="topbar">
          <span className="prompt">
            josefa<b>@</b>ej-logiciel<b>:~$</b>
          </span>
          <nav>
            <a href="#init">parcours</a>
            <a href="#projets">projets</a>
            <a href="#auto">automatisation</a>
            <a href="#contact" className="nav-cta">
              contact
            </a>
          </nav>
        </header>

        <div className="hero-body">
          <p className="status">
            <span className="dot" />
            {profil.statut}
          </p>
          <h1>
            Esoalahy
            <br />
            Josefa<b>.</b>
          </h1>
          <p className="tagline">
            {profil.accroche} <b>{profil.accrocheFin}</b>
          </p>
        </div>

        <div className="pipeline">
          <div className="pipeline-line">
            <span className="pkt" />
          </div>
          <ol className="pipeline-steps">
            {etapes.map((e) => (
              <li key={e.id}>
                <a href={`#${e.id}`} className={`step step--${e.etat}`}>
                  <span className="node" />
                  <span className="step-id">{e.id}</span>
                  <span className="step-label">{e.court}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── PARCOURS ───────── */}
      <section className="road">
        <Spine />
        <div className="stages">
          <div id="init" className="stage" data-reveal>
            <div className="stage-text is-right">
              <p className="meta">{init.meta}</p>
              <Titre lignes={init.titre} />
              <p className="lead">{init.texte}</p>
            </div>
            <Noeud etat="fait" />
            <div className="hello">
              &gt; <Typing texte="hello world" />
            </div>
          </div>

          <div id="build" className="stage is-flipped" data-reveal>
            <div className="diplomas">
              <div className="card card--bac">
                <p className="card-year">{build.cartes.bac.annee}</p>
                <p className="card-title">{build.cartes.bac.titre}</p>
              </div>
              <div className="card card--diploma">
                <p className="card-year">{build.cartes.diplome.annee}</p>
                <p className="card-title">{build.cartes.diplome.titre}</p>
                <p className="card-sub">{build.cartes.diplome.ecole}</p>
              </div>
              <div className="card card--self">
                <p className="card-title">+ autoformation</p>
                <p>Linux, documentation, projets réels</p>
              </div>
            </div>
            <Noeud etat="fait" />
            <div className="stage-text">
              <p className="meta">{build.meta}</p>
              <Titre lignes={build.titre} />
              <p className="lead">{build.texte}</p>
            </div>
          </div>

          <div id="test" className="stage" data-reveal>
            <div className="stage-text is-right">
              <p className="meta">{test.meta}</p>
              <Titre lignes={test.titre} />
              <p className="lead">{test.texte}</p>
            </div>
            <Noeud etat="fait" />
            <div className="tests">
              <p className="tests-big">{test.tests.length} passed</p>
              <ul>
                {test.tests.map((t) => (
                  <li key={t.nom}>
                    <b>✓</b> {t.nom} {t.outil && <i>{t.outil}</i>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="deploy" className="stage is-flipped" data-reveal>
            <div className="term">
              <div className="term-bar">
                <span />
                <span />
                <span />
              </div>
              <LiveStatus />
            </div>
            <Noeud etat="fait" />
            <div className="stage-text">
              <p className="meta">{deploy.meta}</p>
              <Titre lignes={deploy.titre} />
              <p className="lead">{deploy.texte}</p>
            </div>
          </div>

          <div id="monitor" className="stage" data-reveal>
            <div className="stage-text is-right">
              <p className="meta is-amber">{monitor.meta}</p>
              <Titre lignes={monitor.titre} />
              <p className="lead">{monitor.texte}</p>
            </div>
            <Noeud etat="en-cours" />
            <div>
              <div className="bars" aria-hidden="true">
                {hauteurs.map((h, i) => (
                  <span
                    key={i}
                    className={`bar${i > 19 ? " is-live" : ""}`}
                    style={{ height: `${h}%`, animationDelay: `${(i % 6) * 0.15}s` }}
                  />
                ))}
              </div>
              <p className="bars-legend">
                progression · <b>en cours</b>
              </p>
            </div>
          </div>

          <div id="next" className="stage" data-reveal>
            <div className="stage-spacer" />
            <Noeud etat="a-venir" />
            <div className="stage-text">
              <p className="meta is-muted">{next.meta}</p>
              <h2 className="stage-title is-muted">
                Votre équipe<span>?</span>
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── PROJETS ───────── */}
      <section id="projets" className="block">
        <div className="wrap">
          <p className="kicker">artefacts déployés</p>
          <h2 className="big-title" data-reveal>
            Des logiciels qui servent
            <br />
            <span>de vraies entreprises.</span>
          </h2>

          <div className="featured">
            {phares.map((p) => (
              <article key={p.titre} className="feature" data-reveal>
                <div>
                  <span className="kicker small">{p.contexte}</span>
                  <h3>{p.titre}</h3>
                  <p className="feature-problem">{p.probleme}</p>
                  <p className="feature-stack">{p.stack}</p>
                  {p.lien && (
                    <a className="live-link" href={p.lien} target="_blank" rel="noopener">
                      <span className="live-dot" /> voir en ligne · {p.lien.replace("https://", "")} ↗
                    </a>
                  )}
                </div>
                <div className="feature-log">
                  <span className="feature-cmd">$ git log --author=josefa</span>
                  <ul>
                    {p.fait.map((f) => (
                      <li key={f}>
                        <b>✓</b>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="others">
            {autres.map((p) => (
              <article key={p.titre} className="other" data-reveal>
                <span className="kicker small">{p.contexte}</span>
                <h3>{p.titre}</h3>
                <p>{p.texte}</p>
                <p className="feature-stack">{p.stack}</p>
                {"lien" in p && p.lien && (
                  <a className="live-link" href={p.lien} target="_blank" rel="noopener">
                    <span className="live-dot" /> voir en ligne ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── AUTOMATISATION ───────── */}
      <section id="auto" className="block">
        <div className="wrap">
          <p className="kicker">$ crontab -l</p>
          <h2 className="big-title" data-reveal>
            Ce qui tourne
            <br />
            <span>sans moi.</span>
          </h2>

          <div className="cron">
            {automatisations.map((a) => (
              <div key={a.declencheur} className="cron-row" data-reveal>
                <span className="cron-trigger">@{a.declencheur}</span>
                <span className="cron-title">{a.titre}</span>
                <span className="cron-text">
                  {a.texte} <i>· {a.outil}</i>
                </span>
              </div>
            ))}
          </div>

          <div className="tools" data-reveal>
            {outils.map((o, i) => (
              <span key={o} className={i % 2 === 0 ? "is-on" : undefined}>
                {o}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CONTACT ───────── */}
      <section id="contact" className="contact">
        <div className="wrap">
          <p className="contact-meta">
            stage <b>next</b> · en attente d&apos;approbation
          </p>
          <h2 data-reveal>
            On déploie
            <br />
            ensemble ?
          </h2>
          <p className="contact-lead">Un poste, une mission, un logiciel à mettre en production : écrivez-moi.</p>
          <ContactForm />
          <footer className="footer">
            {profil.liens.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <span>© {new Date().getFullYear()} {profil.nom}</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
