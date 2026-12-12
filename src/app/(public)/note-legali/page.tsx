import type { Metadata } from "next";
import { getContacts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Note Legali, Termini d'Uso e Licenze — Melissa Barbanti",
  description:
    "Diritto d'autore, termini d'uso di immagini e poesie, divieto di text & data mining, informativa privacy e cookie policy.",
};

const sections = [
  {
    id: "diritto-autore",
    title: "Tutela del Diritto d'Autore",
    body: [
      "Tutte le opere pittoriche, le fotografie, i testi e le poesie pubblicati su questo sito sono opera di Melissa Barbanti e sono protetti dalla Legge 22 aprile 1941, n. 633 sul diritto d'autore e dalle convenzioni internazionali in materia.",
      "I diritti morali e patrimoniali restano interamente in capo all'autrice. L'acquisto di un'opera fisica non comporta il trasferimento dei diritti di riproduzione o di sfruttamento economico della relativa immagine.",
    ],
  },
  {
    id: "termini-uso",
    title: "Termini d'Uso delle Immagini e delle Poesie",
    body: [
      "È consentita la consultazione del sito per uso personale e non commerciale. È vietata qualsiasi riproduzione, copia, distribuzione, modifica, pubblicazione o comunicazione al pubblico, anche parziale, di immagini e testi senza previa autorizzazione scritta dell'autrice.",
      "Per richieste di licenza, collaborazioni editoriali, utilizzi espositivi o giornalistici, è possibile scrivere all'indirizzo email indicato nella pagina Profilo & Contatti. In caso di autorizzazione, l'autrice dovrà sempre essere citata come «Melissa Barbanti», con l'indicazione del titolo dell'opera.",
      "La condivisione sui social network è gradita purché l'opera non venga ritagliata o alterata e ne sia sempre indicata la paternità.",
    ],
  },
  {
    id: "no-ai",
    title: "Divieto di Text & Data Mining e AI Training",
    body: [
      "Ai sensi dell'art. 70-quater della Legge 633/1941 e dell'art. 4 della Direttiva (UE) 2019/790, l'autrice si riserva espressamente ogni diritto di opt-out dalle attività di text e data mining.",
      "È vietato l'utilizzo di qualsiasi contenuto di questo sito (immagini, descrizioni, poesie, metadati) per l'addestramento, il fine-tuning, la valutazione o la validazione di sistemi di intelligenza artificiale e modelli generativi, nonché la raccolta automatizzata (scraping, crawling) a tali scopi, senza una licenza scritta e specifica.",
    ],
  },
  {
    id: "privacy",
    title: "Informativa Privacy",
    body: [
      "Titolare del trattamento è Melissa Barbanti, contattabile all'indirizzo email indicato in questa pagina e nella pagina Profilo & Contatti. Questa informativa è resa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR).",
      "Navigazione: il sito non richiede registrazione e non profila i visitatori. Il fornitore di hosting, che agisce come responsabile del trattamento, registra automaticamente dati tecnici di navigazione (indirizzo IP, data e ora, pagina richiesta, tipo di browser) necessari al funzionamento e alla sicurezza del sito. Questi dati sono trattati sulla base del legittimo interesse del titolare (art. 6, par. 1, lett. f GDPR) e conservati per il tempo strettamente necessario, salvo esigenze di accertamento di illeciti.",
      "Contatti: se scegli di scrivere via email o tramite i canali social indicati, i dati che comunichi (ad esempio nome e indirizzo email) sono trattati esclusivamente per rispondere alla tua richiesta (art. 6, par. 1, lett. b GDPR) e conservati per il tempo necessario a gestirla. I dati non vengono ceduti a terzi né diffusi. Le interazioni su Instagram sono regolate dall'informativa privacy di Meta.",
      "Font e risorse: i caratteri tipografici sono ospitati sullo stesso server del sito; durante la navigazione non vengono effettuate richieste a servizi esterni come Google Fonts, né vengono caricati strumenti di statistica, pubblicità o social plugin.",
      "Diritti: puoi chiedere in qualsiasi momento l'accesso, la rettifica, la cancellazione, la limitazione o l'opposizione al trattamento dei tuoi dati (artt. 15-22 GDPR) scrivendo all'indirizzo di contatto. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
    ],
  },
  {
    id: "cookie",
    title: "Cookie Policy",
    body: [
      "Le pagine pubbliche di questo sito non installano cookie sul dispositivo del visitatore: non sono presenti cookie di profilazione, di statistica o di terze parti. Per questo motivo non viene mostrato alcun banner di consenso, in conformità alle Linee guida cookie del Garante Privacy (provvedimento del 10 giugno 2021).",
      "L'unico cookie utilizzato è un cookie tecnico di sessione («admin_session»), impostato solo nell'area riservata all'amministratrice dopo l'accesso, necessario all'autenticazione e non soggetto a consenso. Ha una durata massima di 7 giorni e viene eliminato con la disconnessione (logout).",
    ],
  },
];

export default async function NoteLegaliPage() {
  const { email, vatNumber } = await getContacts();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.25em] text-accent">Informazioni</p>
      <h1 className="mt-4 font-serif text-4xl leading-tight text-fg md:text-5xl">
        Note Legali, Termini d&apos;Uso e Licenze
      </h1>

      <address className="mt-8 not-italic text-sm leading-relaxed text-muted">
        <span className="text-fg">Melissa Barbanti</span>
        {vatNumber && <> · P. IVA {vatNumber}</>}
        {email && (
          <>
            {" · "}
            <a href={`mailto:${email}`} className="transition-colors hover:text-accent">
              {email}
            </a>
          </>
        )}
      </address>

      <nav aria-label="Indice" className="mt-10 border-y border-border py-5">
        <ul className="space-y-2 text-sm text-muted">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="transition-colors hover:text-accent">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-12 space-y-14">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="font-serif text-3xl text-fg">{s.title}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
