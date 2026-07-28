import Link from "next/link";
import { getRuntimeEnv } from "./runtime-env";
import { ensureCms } from "./admin/cms";
import ProjectCarousel, { type HomeProject } from "./project-carousel";

export const dynamic = "force-dynamic";

async function loadProjects(): Promise<HomeProject[]> {
  try {
    await ensureCms();
    const rows = await getRuntimeEnv().DB.prepare(
      "SELECT slug,title,category,summary,cover_media_id FROM projects WHERE published=1 ORDER BY created_at DESC",
    ).all<{slug:string;title:string;category:string;summary:string;cover_media_id:string|null}>();
    return rows.results.map((project) => ({
      slug: project.slug,
      title: project.title,
      category: project.category,
      summary: project.summary,
      coverMediaId: project.cover_media_id,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const projects = await loadProjects();
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="#home" aria-label="RCR Innovative Labs, home">
          <span className="brand-mark"><i /><i /></span>
          <span>RCR Innovative Labs <small>ETS APS</small></span>
        </Link>
        <nav aria-label="Navigazione principale">
          <a className="active" href="#home">Home</a>
          <a href="#chi-siamo">Chi siamo</a>
          <a href="#cosa-facciamo">Cosa facciamo</a>
          <a href="#lavori">Lavori</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#contatti">Contatti</a>
        </nav>
        <a className="admin-link" href="/admin">Area admin</a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Educazione · Tecnologia · Sostenibilità</p>
            <h1>Innovazione che educa.<br />Tecnologia che protegge.</h1>
            <p className="lead">
              Promuoviamo l’educazione <strong>STEM</strong>, la <strong>fabbricazione digitale</strong>,
              l’<strong>intelligenza artificiale</strong>, la <strong>sostenibilità</strong> e la
              <strong> cooperazione europea</strong> per costruire un futuro migliore insieme.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#lavori">Scopri i nostri progetti <span>→</span></a>
              <a className="button secondary" href="#chi-siamo">Chi siamo <span>→</span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orb orb-a" />
            <div className="orb orb-b" />
            <div className="hero-image" />
          </div>
          <div className="glass-grid">
            <article><span className="icon blue">⌁</span><div><h2>Educazione STEM</h2><p>Percorsi formativi che uniscono sapere, creatività e competenze per il futuro.</p></div></article>
            <article><span className="icon green">♧</span><div><h2>Tecnologie per l’ambiente</h2><p>Soluzioni digitali e sostenibili per proteggere il pianeta e le comunità.</p></div></article>
            <article><span className="icon blue">✦</span><div><h2>Progetti europei</h2><p>Cooperazione internazionale per generare impatto, inclusione e innovazione.</p></div></article>
          </div>
        </section>

        <section className="section story" id="chi-siamo">
          <div>
            <p className="kicker">La nostra storia</p>
            <h2>Un laboratorio nato per trasformare le idee in opportunità</h2>
          </div>
          <div className="story-copy">
            <p>RCR Innovative Labs ETS APS nasce a Campagna, in provincia di Salerno, nel dicembre 2024. L’associazione unisce l’esperienza educativa, tecnica e progettuale del presidente Daniele Raimondo alle competenze informatiche del vicepresidente Nikolas Russo, mettendo in dialogo scuola, territorio, ricerca e Terzo Settore.</p>
            <p>Dal lavoro con elettronica, programmazione, legno e automazione si è sviluppato un ecosistema di laboratori dedicati ad Arduino, stampa 3D, taglio laser, robotica, droni, intelligenza artificiale e monitoraggio ambientale. I progetti hanno raggiunto la Maker Faire Rome nel 2024, 2025 e 2026, ottenuto tre riconoscimenti regionali “Cambiamo Aria” e aperto collaborazioni attraverso eTwinning ed Erasmus+.</p>
            <p>Oggi RCR è un ETS iscritto al RUNTS e sviluppa formazione, prototipi e partenariati nazionali e internazionali con una visione precisa: rendere la tecnologia accessibile, concreta, sostenibile e realmente al servizio delle persone.</p>
          </div>
        </section>

        <section className="section team" id="team">
          <div className="section-heading">
            <div><p className="kicker">Le persone</p><h2>Competenze complementari per trasformare le idee in progetti</h2></div>
            <p>RCR integra progettazione educativa, coordinamento, competenze tecniche e sviluppo informatico.</p>
          </div>
          <div className="team-grid">
            <article>
              <span className="team-initials">DR</span>
              <div><p>Presidente e legale rappresentante</p><h3>Daniele Raimondo</h3><strong>Docente, formatore e progettista STEAM</strong><p>Coordina formazione, progettazione Erasmus+ e LIFE, partenariati, prototipazione e innovazione ambientale.</p></div>
            </article>
            <article>
              <span className="team-initials green-team">NR</span>
              <div><p>Vicepresidente</p><h3>Nikolas Russo</h3><strong>Programmatore informatico</strong><p>Cura lo sviluppo software e informatico dei progetti RCR, contribuendo all’integrazione tra programmazione, sistemi digitali e prototipi tecnologici.</p></div>
            </article>
          </div>
        </section>

        <section className="section capabilities" id="cosa-facciamo">
          <p className="kicker">Cosa facciamo</p>
          <h2>Competenze diverse, un’unica direzione</h2>
          <div className="cap-grid">
            {[
              ["01", "STEM e formazione", "Laboratori e percorsi per studenti e docenti, dalla scuola secondaria alla formazione professionale."],
              ["02", "Digital fabrication", "Progettazione 2D/3D, stampa 3D, laser, CAD/CAM, Inkscape e Fusion 360."],
              ["03", "AI e ambiente", "Citizen science, sensori e intelligenza artificiale per biodiversità e qualità dell’aria."],
              ["04", "Elettronica e automazione", "Arduino, ESP32, robotica, droni e prototipi per risolvere problemi concreti."],
              ["05", "Inclusione sociale", "Tecnologie didattiche e ausili progettati intorno alle persone e ai loro bisogni."],
              ["06", "Cooperazione europea", "Erasmus+, eTwinning, VET e partnership internazionali per condividere competenze."],
            ].map(([n, title, text]) => (
              <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section className="section work" id="lavori">
          <div className="section-heading">
            <div><p className="kicker">Lavori e progetti</p><h2>Idee che diventano prototipi, esperienze e cambiamento</h2></div>
            <p>Ogni progetto ha una storia, un problema da affrontare e una comunità da coinvolgere.</p>
          </div>
          {projects.length ? <ProjectCarousel projects={projects} /> : <p className="projects-empty">I lavori saranno disponibili a breve.</p>}
        </section>

        <section className="section cv" id="curriculum">
          <div className="portrait-card">
            <div className="portrait-initials">DR</div>
            <div><span>Presidente e legale rappresentante</span><strong>RCR Innovative Labs ETS APS</strong></div>
          </div>
          <div className="cv-copy">
            <p className="kicker">Daniele Raimondo</p>
            <h2>Docente, formatore e innovatore STEAM</h2>
            <p>Presidente, legale rappresentante e coordinatore Erasmus+ di RCR Innovative Labs ETS APS. Docente ed esperto STEM, unisce formazione teologica e filosofica, vent’anni di esperienza industriale e competenze avanzate nella progettazione educativa, ambientale e tecnologica.</p>
            <div className="cv-facts">
              <div><strong>20 anni</strong><span>di esperienza industriale</span></div>
              <div><strong>C2 · B2</strong><span>inglese e tedesco certificati</span></div>
              <div><strong>400+</strong><span>ore recenti di docenza STEM e digitale</span></div>
              <div><strong>3</strong><span>selezioni alla Maker Faire Rome</span></div>
            </div>
            <Link className="text-link" href="/curriculum">Leggi il curriculum completo <span>→</span></Link>
          </div>
        </section>

        <section className="contact" id="contatti">
          <div><p className="kicker light">Costruiamo qualcosa insieme</p><h2>Scuole, enti e partner europei: parliamo del prossimo progetto.</h2></div>
          <div className="contact-details contact-people">
            <article>
              <span>Presidente e legale rappresentante</span>
              <h3>Daniele Raimondo</h3>
              <a href="tel:+393381443306">+39 338 144 3306</a>
              <a href="mailto:info@mrlegno.com">info@mrlegno.com</a>
            </article>
            <article>
              <span>Vicepresidente</span>
              <h3>Nikolas Russo</h3>
              <strong>Programmatore informatico</strong>
              <a href="tel:+393483341757">+39 348 334 1757</a>
              <a href="mailto:nikolasrusso549@gmail.com">nikolasrusso549@gmail.com</a>
            </article>
            <p>Campagna (SA), Italia</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark"><i /><i /></span><span>RCR Innovative Labs <small>ETS APS</small></span></div>
        <p>C.F. 91074970657 · P. IVA 06310760654 · Associazione iscritta al RUNTS</p>
        <p>© 2026 RCR Innovative Labs ETS APS</p>
      </footer>
    </>
  );
}
