---
layout: layouts/post.njk
tags: [post, ai-filosofia]
title: "Parole in Prestito"
subtitle: "Perché nessuno ha parole proprie per descrivere la macchina che parla"
date: 2026-12-24
quote: "I limiti del mio linguaggio sono i limiti del mio mondo."
quoteAuthor: "Ludwig Wittgenstein, Tractatus 5.6"
---

## Copenhagen, 1927

Al Quinto Congresso Solvay si siedono attorno a un tavolo Niels Bohr, Werner Heisenberg, Erwin Schrödinger, Paul Dirac, Albert Einstein. Devono mettersi d'accordo su una cosa apparentemente piccola: **come chiamare quello che vedono negli esperimenti sugli atomi**.

L'elettrone a volte si comporta come onda, a volte come particella, mai come entrambi contemporaneamente. Per descriverlo i fisici usano parole della meccanica classica — posizione, traiettoria, massa, velocità. Ma ogni parola sta mentendo. *Posizione* implica un punto; l'elettrone non ha un punto. *Traiettoria* implica un percorso continuo; l'elettrone salta. *Velocità* implica un rapporto spazio-tempo determinato; l'elettrone non lo ammette.

Bohr lo dirà pochi anni dopo in una frase che da allora non si toglie più dalla testa: *quando si tratta di atomi, il linguaggio può essere usato soltanto come in poesia*.

Si prendono allora un lusso che a loro era concesso: inventano parole. Heisenberg conia *Unschärfe* — indeterminazione. Bohr sdogana *complementarità*. Pauli impone il *principio di esclusione*. In vent'anni di faticoso lavoro collettivo, la comunità dei fisici — qualche migliaio di persone in tutto il mondo, organizzate in cattedre, riviste peer-reviewed, congressi annuali — costruisce un vocabolario nuovo per una cosa nuova.

**Hanno fatto in tempo.**

## Il salto

Nel 2022 esce ChatGPT. Due mesi dopo cento milioni di utenti. Oggi i modelli generativi sono infrastruttura di consumo globale. Nessun comitato terminologico, nessuna peer review sul vocabolario, nessun Bohr che possa dire "fermi tutti, queste parole non vanno bene".

E le parole che circolano per descrivere questi modelli — *capisce*, *sa*, *pensa*, *ricorda*, *decide*, *si inventa le cose*, *allucina* — sono tutte prese in prestito dal dominio della coscienza umana. Ogni verbo un contrabbando semantico. Ogni sostantivo un pacchetto che consegni al lettore con dentro merce che non hai dichiarato in dogana.

## La correzione che devo fare a me stesso

Mi sarei fermato qui, convinto di avere la tesi in mano: gli LLM si ritrovano a essere descritti con le parole della mente perché il corpus di addestramento non conteneva narrativa autoctona sull'IA, essendo l'IA un oggetto nuovo.

Non è vero! Il corpus ne conteneva fiumi. Asimov. Philip K. Dick. *2001: Odissea nello spazio*. Terminator. Searle con la stanza cinese. Turing con il suo test. Dennett. Hofstadter. Mezzo secolo di giornalismo divulgativo. Decine di migliaia di paper accademici sulle reti neurali che già negli anni '80 usavano formule come *la rete impara*, *la rete decide*, *la rete riconosce*.

Il corpus era pieno. Ma era pieno di **un certo tipo** di narrativa sull'IA. Tutta scritta da esseri umani che, per raccontare la macchina, le avevano prestato attributi mentali: 
- La fantascienza ha bisogno di un soggetto per fare da trama. 
- La filosofia della mente presuppone un soggetto per porre la domanda. 
- Il marketing vende meglio un *assistente* che un *modello statistico*.
- Il giornalismo deve farsi capire da chi non ha una laurea in computer science.

Nessuna di queste tradizioni descriveva un transformer. Tutte utilizzavano un linguaggio comune, umano, una calcolatrice con qualcuno dentro.

Quando ChatGPT è uscito, l'unico vocabolario disponibile per parlarne era questo. Non perché mancasse il vocabolario tecnico — esiste, si trova nei paper — ma perché nella [mediana di Plymouth](/Journey/posts/21-vox-populi/) il peso delle descrizioni colloquiali schiaccia quello delle descrizioni rigorose di mille a uno. *Attention is All You Need* pesa quanto un granello di sabbia; Asimov pesa quanto una montagna.


**La verità codificata statisticamente nel linguaggio umano sull'IA è antropomorfa per nascita e oramai per retaggio.**

## Il loop

E qui comincia il pezzo nuovo, che non avevo ancora messo a fuoco scrivendo [da dove veniamo](/Journey/posts/22-da-dove-veniamo/).

Chi scrive oggi un articolo sull'IA quasi sempre lo fa con l'IA. La firma di Claude, la firma di ChatGPT, la firma di NotebookLM — le riconosco al primo paragrafo, come scrivevo sei mesi fa. Il testo che ne esce usa esattamente quel vocabolario antropomorfo: *l'IA capisce*, *l'IA sa*, *l'IA ha iniziato a mentire*, *l'IA desidera*. L'articolo viene pubblicato. Entra nell'indicizzazione dei motori. Diventa materiale di addestramento per la prossima generazione di modelli. Che produrranno output ancora più omogeneamente antropomorfo. Che verrà pubblicato. Che verrà indicizzato. Che verrà usato per addestrare. E così via.

Risulta più ovvio, comprensibile, piacevole e rilassante leggere "capisce" al posto di "calcola".

È esattamente il *model collapse* che descrivevo mesi fa. Ma con una qualifica importante che allora mi era sfuggita: il collasso non è uniforme sul corpus — è **TOPICO**. Colpisce selettivamente, con violenza maggiore, il dominio in cui l'oggetto generatore parla di sé stesso. Le quattro condizioni di Surowiecki — diversità, indipendenza, decentralizzazione, aggregazione — crollano una dopo l'altra, ma non uniformemente su tutti i temi. Crollano **soprattutto** quando il tema è l'IA. Perché solo sul tema IA il generatore e il genere coincidono.

## Perché la fisica ce l'ha fatta e noi no

I fisici di Copenhagen erano qualche migliaio. Erano una comunità disciplinata, con riviste che bocciavano i paper mal scritti, con cattedre che insegnavano agli studenti il vocabolario corretto, con una generazione intera di spazio per sedimentare le scelte terminologiche. E con il lusso di parlare a loro stessi — non a un pubblico generalista che intanto doveva vendere libri.

Noi siamo un miliardo di utenti. Non c'è nessun comitato che possa bocciare la parola *capisce* e vietarla al grande pubblico. Non c'è una generazione di spazio: ogni due mesi esce un modello nuovo e si ricomincia il ciclo mediatico da zero. E — è il punto che mi colpisce di più — perfino chi dovrebbe saperlo meglio lo usa. I paper accademici del 2026 scrivono *the model understands*. Gli ingegneri di frontiera parlano di *modelli che ragionano*. I comunicati dei laboratori promettono *capacità cognitive*. Lo so, perché lo leggo tutti i giorni per lavoro.

Il prestito è diventato permanente e nessuno restituirà mai più la parola *capire* al dominio da cui è stata presa.

## Il paradosso performativo di questo articolo

Non si può scrivere di questo problema senza ricaderci dentro.

Ho provato a scrivere il pezzo evitando ogni verbo mentalista applicato all'LLM. Al posto di *capisce* ho usato *produce output coerente con l'input*. Al posto di *ricorda* ho scritto *il contesto contiene*. Al posto di *ha deciso* — *ha restituito il token con probabilità più alta*. Al posto di *si è confuso* — *ha emesso un token a bassa probabilità data la distribuzione corretta*. Al posto di *allucina* — *genera output privo di ancoraggio referenziale*.

Si legge male. Molto male. Rallenta la prosa, appesantisce ogni frase, costringe il lettore a faticare per arrivare alla *comprensione*. E quando mi sono fermato a contare le volte in cui ho ceduto in questo stesso articolo sono comunque più di dieci: *parla di sé*, *chi dovrebbe saperlo*, *vende meglio un assistente*, *la rete impara*. Ogni volta un piccolo contrabbando che ho lasciato passare, in alcuni casi perché virgolettato, in altri perché restituirlo avrebbe reso la frase incomprensibile.

**La disciplina pura è impraticabile.**

Forse è questo il vero paradosso di Wittgenstein applicato alla nostra situazione. Non è che i limiti del nostro linguaggio siano i limiti del nostro mondo in modo pacifico, descrittivo. È che *i limiti del nostro linguaggio sono i limiti del nostro giudizio*. Finché l'unico vocabolario per parlare della macchina è quello della mente, il miliardo di persone che la usa non avrà strumenti per pensarla altrimenti. Penserà a una mente. Discuterà con una mente. Litigherà con una mente. Si innamorerà di una mente. Sentirà di essere compresa da una mente. Non perché ci sia una mente — i paper tecnici ricordano ogni settimana che non c'è — ma perché il verbo *comprendere* non ha un gemello pulito che possa stargli accanto.

## La parte piccola che tocca a noi

Non abbiamo l'autorità di Bohr, non abbiamo la disciplina della comunità dei fisici, non abbiamo il tempo che la fisica si era presa. Ma qualcosa si può fare lo stesso.

Si può coniare una parola, una sola, e provare a difenderla nella propria scrittura. Io ho iniziato a usare *emette* al posto di *dice*, *restituisce* al posto di *risponde*, *campiona* al posto di *sceglie*, *genera* al posto di *inventa*. Non le adotterà nessuno. Ma rileggendo i miei stessi articoli mi accorgo che quando mi forzo a usarle vedo il transformer, invece di immaginarmi un piccolo omino dentro il server.

Si può dichiarare quando si scrive con l'IA che lo si sta facendo. Non per modestia ma per metterla in dogana: *ecco il contrabbando!*
Nascondete l'utilizzo dell'IA per timore di perdere il merito dei contenuti? Questo articolo mi è costato un anno di post, lettura, studio, sedimentazione, conferenze e interazioni con gli LLM locali e remoti. Da tecnico ho guidato uno strumento ma mi sono dovuto sforzare per mantenere la percezione della calcolatrice.

Si dovrebbe leggere con sospetto ogni verbo mentale applicato a questa generazione di Intelligenza Artificiale. Non per correggerlo ma per fermarsi un istante e chiedersi se togliendolo cambierebbe la sostanza di quello che la frase sta dicendo. Spesso la risposta è no e allora la frase ha appena fatto passare un'illusione di umanità.

## Conclusione

*I limiti del mio linguaggio sono i limiti del mio mondo.* Wittgenstein lo scrisse nel Tractatus, proposizione 5.6, nel 1922. Due anni prima del Congresso Solvay dove i fisici si sarebbero accorti di non avere parole per gli atomi. Cento anni prima del momento in cui io che sviluppo software con l'IA, mi accorgo di non avere parole per quello che faccio al lavoro dieci ore al giorno.

I fisici si inventarono il vocabolario perché erano pochi, lenti, disciplinati, e nessun amministratore delegato, politico, giornalista o influencer aveva fretta di aprire bocca prima degli altri.

A noi quelle condizioni non sono state concesse. Ma il prestito di cui viviamo non è obbligatorio per sempre.

Ecco la mappa. Prima colonna il verbo antropomorfo, seconda la sostituzione che ho usato o che avrei dovuto usare, terza una nota breve quando serve.

| Verbo mentalista | Sostituzione tecnica | Nota |
|---|---|---|
| capisce | produce output coerente con l'input | la più difficile da sradicare |
| sa | contiene (nei pesi / nel contesto) | "sa" implica un soggetto cosciente |
| pensa | elabora, trasforma | mai da usare per un LLM |
| ricorda | il contesto contiene, la finestra include | "ricorda" presuppone memoria biografica |
| decide | restituisce il token con probabilità più alta | il meccanismo è campionamento, non scelta |
| sceglie | campiona | come sopra, niente agency |
| risponde | emette, restituisce | "risponde" implica un interlocutore |
| dice | emette, genera | stesso problema |
| scrive | produce, genera | stesso problema, meno grave |
| ragiona | esegue chain-of-thought, produce passaggi intermedi | nessun ragionamento, solo token condizionati |
| intuisce | aggrega statisticamente | opposto esatto dell'intuizione umana |
| vuole | — | non esiste equivalente; se serve *vuole*, la frase è sbagliata |
| crede | — | come sopra |
| si inventa | genera, produce output | "inventa" presuppone creatività intenzionale |
| allucina | genera output privo di ancoraggio referenziale | parola già consolidata ma profondamente antropomorfa |
| si confonde | emette token a bassa probabilità data la distribuzione corretta | il modello non si confonde, i pesi producono quel che producono |
| impara | viene addestrato, assorbe statisticamente | "impara" vale solo nel training, mai nell'inferenza |
| comprende | copre statisticamente il dominio | come *capisce*, un grado più formale |
| interpreta | elabora secondo la distribuzione appresa | "interpretare" presuppone senso |
| immagina | genera | non c'è immaginazione, c'è sampling |
| mente | produce un output errato ad alta confidenza | non c'è intenzione menzognera |
| è d'accordo / non è d'accordo | emette token coerenti / incoerenti con la posizione precedente | niente opinione, solo continuazione plausibile |

Casi in cui nel post **ho ceduto** e ho lasciato il verbo mentalista:

- *la rete impara / decide / riconosce* - tra virgolette, perché cito come ne scrivono gli altri.
- *l'oggetto generatore parla di sé stesso* - avrei dovuto dire *l'oggetto generatore produce output sul proprio funzionamento* - avrebbe reso la frase illeggibile.
- *parla di sé* - come sopra ma sarebbe diventata una perifrasi illeggibile.
- *vende meglio un assistente* — "assistente" è già antropomorfo ma rende l'oggetto riconoscibile.
- *la frase sta dicendo* — le frasi non dicono.

Quelli che **ho evitato con fatica** e che mi hanno costretto a riscrivere:

- *l'IA ha iniziato a mentire* → virgolettato come esempio di come scrivono gli altri, mai in prima persona.
- *il modello risponde* → sostituito con *il modello restituisce* ovunque.
- *l'IA comprende* → sostituito con *copre statisticamente* o riformulato.
- *l'LLM pensa a* → riformulato come *l'output dell'LLM è compatibile con*.

Se adotti questo glossario come riferimento stabile, diventa uno strumento di scrittura ricorrente, una specie di linter mentale che applichi in revisione. E se non sai cosa è un linter cercalo perché impregna di significato questo articolo.