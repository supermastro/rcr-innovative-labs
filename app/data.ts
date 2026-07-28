export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  highlights: string[];
};

export const seedProjects: Project[] = [
  {
    slug: "birdnet-live",
    title: "BirdNET Live",
    category: "Intelligenza artificiale · Biodiversità · Citizen science",
    summary: "Una rete intelligente per riconoscere gli uccelli, osservare la biodiversità e avvicinare le comunità alla citizen science.",
    body: [
      "BirdNET Live integra intelligenza artificiale, microfoni ambientali, telecamere e sistemi autonomi alimentati da energia solare. Le stazioni riconoscono le specie ornitiche dai loro canti e rendono i dati utili per educazione, ricerca e tutela della biodiversità.",
      "Il progetto nasce per creare una rete di osservazione accessibile a scuole, associazioni e comunità locali. Ogni postazione diventa un laboratorio a cielo aperto in cui tecnologia e natura si incontrano.",
      "Il modello può essere applicato in aree protette e corridoi ecologici, con particolare attenzione all’Oasi WWF di Persano, al fiume Calore e al Polveracchio.",
    ],
    highlights: ["AI per il riconoscimento bioacustico", "Monitoraggio continuo", "Energia solare", "Didattica e citizen science"],
  },
  {
    slug: "pollution-washing-machine",
    title: "PWM — Pollution Washing Machine",
    category: "Qualità dell’aria · Ingegneria ambientale · Maker education",
    summary: "Una soluzione sperimentale per ridurre il particolato atmosferico outdoor attraverso nebulizzazione e lavaggio dell’aria.",
    body: [
      "La Pollution Washing Machine è un sistema modulare ideato per affrontare un problema concreto: la qualità dell’aria negli spazi esterni frequentati dalle persone.",
      "Il prototipo utilizza linee di ugelli ad alta pressione, ventilazione, sensori ambientali e vasche di raccolta. L’obiettivo è catturare le particelle sospese e produrre dati utili a valutare l’efficacia del trattamento.",
      "Il progetto è stato presentato alla Maker Faire Rome, ha ottenuto riconoscimenti regionali nell’ambito di “Cambiamo Aria” ed è stato candidato all’IF Design Award 2026.",
    ],
    highlights: ["Maker Faire Rome", "Tre riconoscimenti regionali", "Sensoristica ambientale", "Candidato IF Design Award"],
  },
  {
    slug: "digiwood",
    title: "DIGIWOOD",
    category: "Erasmus+ · VET · Artigianato digitale",
    summary: "Un percorso europeo che unisce progettazione digitale, lavorazione del legno e manifattura sostenibile.",
    body: [
      "DIGIWOOD porta l’esperienza artigianale dentro i laboratori digitali. Studenti e docenti lavorano con CAD/CAM, laser, stampa 3D e tecniche tradizionali per progettare oggetti sostenibili.",
      "La cooperazione coinvolge partner scolastici italiani e turchi e collega formazione professionale, inclusione, mobilità e scambio culturale.",
      "L’obiettivo è costruire competenze spendibili e una rete duratura tra scuole, professionisti e organizzazioni del territorio.",
    ],
    highlights: ["CAD/CAM e laser", "Green manufacturing", "Mobilità europea", "Competenze VET"],
  },
  {
    slug: "voltapagine-automatico",
    title: "Voltapagine automatico",
    category: "Arduino · Stampa 3D · Inclusione",
    summary: "Un dispositivo meccanico ed elettronico sviluppato con gli studenti per voltare automaticamente pagine e spartiti.",
    body: [
      "Il voltapagine nasce come percorso di formazione scuola-lavoro realizzato con gli studenti dell’I.I.S. Mattei-Fortunato. Il laboratorio integra progettazione meccanica, elettronica e programmazione.",
      "Arduino controlla il motore e la sequenza di movimento, mentre stampa 3D e prototipazione permettono di sperimentare rulli, supporti e sistemi di presa.",
      "Oltre alla sfida tecnologica, il progetto mostra come un prototipo possa diventare uno strumento di autonomia e inclusione.",
    ],
    highlights: ["Percorso di 30 ore", "Arduino e motore 12 V", "Prototipazione 3D", "Accessibilità"],
  },
];
