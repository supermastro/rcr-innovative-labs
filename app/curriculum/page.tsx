import Link from "next/link";

export default function CurriculumPage() {
  return <main className="cv-page">
    <header className="detail-nav"><Link href="/#curriculum">← Home</Link><strong>RCR Innovative Labs ETS APS</strong></header>
    <section className="cv-title">
      <p className="kicker">Presidente · Legale rappresentante · Erasmus+ Coordinator</p>
      <h1>Daniele Raimondo</h1>
      <p>Docente, formatore, progettista europeo e innovatore STEAM. Un profilo interdisciplinare che unisce industria, scuola, Terzo Settore, ricerca applicata e servizio ecclesiale.</p>
    </section>
    <section className="academic-section">
      <div className="academic-heading">
        <div><p className="kicker">Formazione accademica</p><h2>Un percorso tra filosofia, teologia, pedagogia e tecnologia</h2></div>
        <p>Una preparazione interdisciplinare costruita nel tempo e oggi orientata alle implicazioni etiche, educative e sociali dell’innovazione scientifica e tecnologica.</p>
      </div>
      <div className="academic-grid">
        <article className="academic-featured"><span>In corso · Discussione prevista 26 ottobre 2026</span><h3>Laurea magistrale LM-78</h3><strong>Ontologia ed etica del pensiero scientifico e tecnologico</strong><p>Pontificia Università Lateranense, in double degree con l’Università degli Studi di Perugia. Percorso dedicato alla filosofia della scienza, all’etica della tecnologia e ai fondamenti della persona.</p></article>
        <article><span>Dal 2025</span><h3>Culture e Religioni</h3><strong>Corso di laurea magistrale</strong><p>Sapienza Università di Roma, Facoltà di Lettere e Filosofia.</p></article>
        <article><span>2024 · Magna Cum Laude</span><h3>Baccalaureato in Sacra Teologia</h3><strong>Pontificia Facoltà Teologica Teresianum, Roma</strong><p>Tesi: “La beatitudine in Tommaso d’Aquino”. Valutazione 27,13/30.</p></article>
        <article><span>2022 · 107/110</span><h3>Laurea magistrale in Scienze religiose</h3><strong>Indirizzo catechetico-pastorale</strong><p>ISSR “San Matteo” di Salerno. Tesi sul sacerdozio battesimale e ministeriale.</p></article>
        <article><span>2021 · Summa Cum Laude</span><h3>Laurea triennale in Filosofia</h3><strong>Pontificia Università Lateranense, Roma</strong><p>Media finale 29/30. Tesi: “Il Bene per l’uomo e la felicità perfetta della Summa”.</p></article>
        <article><span>2019 · 108/110</span><h3>Laurea magistrale in Scienze religiose</h3><strong>Indirizzo pedagogico-didattico</strong><p>ISSR “San Matteo” di Salerno. Titolo qualificante per l’insegnamento della religione cattolica.</p></article>
        <article><span>1997 · 54/60</span><h3>Ragioniere, perito commerciale e programmatore</h3><strong>I.T.C.S. “F. Besta”, Battipaglia</strong><p>Diploma che costituisce la prima base del percorso informatico, organizzativo e progettuale.</p></article>
      </div>
      <div className="advanced-training">
        <p className="kicker">Corsi, certificazioni e aggiornamento</p>
        <div>
          <span>Sostenibilità e transdisciplinarità · Sapienza Università di Roma · 35 ore</span>
          <span>Progettare, insegnare e valutare · Formazione docenti · 50 ore</span>
          <span>Tutela dei minori e relazioni sicure nella scuola · 2026</span>
          <span>Arte, teologia e pedagogia: il culto di San Michele · 2026</span>
          <span>Formazione continua in coding, Arduino, CAD, stampa 3D, laser, droni e intelligenza artificiale</span>
        </div>
      </div>
    </section>
    <section className="cv-layout">
      <aside>
        <h2>Contatti</h2><p>Campagna (SA), Italia</p><a href="tel:+393381443306">+39 338 144 3306</a><a href="mailto:info@mrlegno.com">info@mrlegno.com</a>
        <h2>Lingue</h2><ul><li>Italiano madrelingua</li><li>Inglese C2</li><li>Tedesco B2</li></ul>
        <h2>Ambiti</h2><ul><li>Formazione STEM e digitale</li><li>Progettazione Erasmus+, eTwinning e LIFE</li><li>Digital fabrication e CAD</li><li>AI e monitoraggio ambientale</li><li>Arduino, ESP32, Raspberry Pi e IoT</li><li>Stampa 3D, laser, droni e automazione</li></ul>
      </aside>
      <div className="timeline">
        <article><span>Dal 2024 a oggi</span><h2>Presidente di RCR Innovative Labs ETS APS</h2><p>Presidente e legale rappresentante dal 12 dicembre 2024. Coordina quattro candidature Erasmus+ nei settori Scuola e VET, collaborazioni eTwinning e la costruzione di un partenariato LIFE Natura e Biodiversità con enti pubblici, università e organizzazioni europee.</p></article>
        <article><span>2024–2026</span><h2>Docente ed esperto STEM</h2><p>Docente presso l’I.C. “Giovanni Palatucci” di Campagna e membro del team digitale. Ha condotto numerosi moduli per alunni e docenti su coding, robotica educativa, Tinkercad, stampa 3D, Inkscape, laser, droni, presentazioni digitali e orientamento tecnico-professionale.</p></article>
        <article><span>2026</span><h2>Progettazione e formazione applicata</h2><p>Ha coordinato il percorso FSL dell’I.I.S. “Mattei-Fortunato” su CAD, stampa 3D, elettronica e Arduino e diversi moduli del Programma Nazionale “Scuola e Competenze”, traducendo la progettazione in laboratori concreti e interdisciplinari.</p></article>
        <article><span>2003–2022</span><h2>Vent’anni di esperienza industriale</h2><p>Tecnico meccanico presso Silgan White Cap di Battipaglia, con responsabilità nel controllo, nella regolazione e nella manutenzione di macchine per la produzione industriale. Un’esperienza che ha consolidato precisione, organizzazione e problem solving.</p></article>
        <article><span>Competenze tecniche</span><h2>Dalla meccanica all’intelligenza artificiale</h2><p>Progettazione CAD, stampa 3D, fabbricazione digitale, incisione e taglio laser, elettronica, automazione e tecnologie embedded. Integra Arduino, ESP32, Raspberry Pi, sensori, attuatori, IoT e AI in dispositivi educativi, ambientali e assistivi.</p></article>
        <article><span>Riconoscimenti</span><h2>Maker Faire e “Cambiamo Aria”</h2><p>Selezionato alla Maker Faire Rome 2024 con PWM, nel 2025 con Automatic Music Stand e nel 2026 con BirdNET Live. Ha ottenuto tre riconoscimenti regionali “Cambiamo Aria” per progetti dedicati alla qualità dell’aria e all’innovazione.</p></article>
        <article><span>Servizio</span><h2>Diacono permanente</h2><p>Diacono permanente dell’Arcidiocesi di Salerno-Campagna-Acerno. Svolge il proprio ministero con particolare attenzione alla formazione, alla catechesi, all’accompagnamento delle famiglie e al servizio della comunità ecclesiale.</p></article>
        <article><span>Visione</span><h2>La tecnologia al servizio dell’uomo</h2><p>Considera l’innovazione uno strumento di crescita delle persone e dei territori. Il suo lavoro mette in relazione competenze teoriche e pratiche per trasformare idee complesse in soluzioni educative, inclusive e sostenibili.</p></article>
      </div>
    </section>
  </main>;
}
