window.GRAMMAR_SHEETS = [
  // A1
  {
    id: 'gs_a1_cases', level: 'A1', title: '1. Nominativ & Akkusativ (Articles & Négation kein-)',
    rule: 'Le Nominativ marque le sujet (Wer/Was?). L’Akkusativ marque le complément d’objet direct (Wen/Was?). Seul le masculin change : der → den, ein → einen, kein → keinen.',
    tableHtml: `
      <div class="gram-table-wrap">
        <table class="gram-table">
          <thead><tr><th>Cas</th><th>Masculin (der)</th><th>Féminin (die)</th><th>Neutre (das)</th><th>Pluriel (die)</th></tr></thead>
          <tbody>
            <tr><td><strong>Nominativ</strong> (sujet)</td><td><span class="text-der">der</span> / ein / kein</td><td><span class="text-die">die</span> / eine / keine</td><td><span class="text-das">das</span> / ein / kein</td><td>die / — / keine</td></tr>
            <tr><td><strong>Akkusativ</strong> (COD)</td><td><span class="text-der">den</span> / einen / keinen</td><td><span class="text-die">die</span> / eine / keine</td><td><span class="text-das">das</span> / ein / kein</td><td>die / — / keine</td></tr>
          </tbody>
        </table>
      </div>
    `,
    examples: [
      { de: 'Der Mann (Nom.) trinkt einen Kaffee (Akk.).', fr: 'L’homme boit un café.' },
      { de: 'Ich habe leider keinen Schlüssel (Akk.).', fr: 'Je n’ai malheureusement pas de clé.' }
    ]
  },
  {
    id: 'gs_a1_order', level: 'A1', title: '2. Ordre des mots : Position 2 & Satzklammer (Parenthèse verbale)',
    rule: 'Dans une phrase déclarative, le verbe conjugué est TOUJOURS en Position 2. S’il y a un modal ou un préfixe séparable, la deuxième partie va tout à la fin (Satzklammer). Dans une question fermée (Ja/Nein), le verbe conjugué est en Position 1.',
    tableHtml: `
      <div class="gram-table-wrap">
        <table class="gram-table">
          <thead><tr><th>Position 1</th><th>Position 2 (Verbe conj.)</th><th>Milieu (Sujet / Temps / Lieu)</th><th>Fin de phrase</th></tr></thead>
          <tbody>
            <tr><td>Ich</td><td><strong>lerne</strong></td><td>heute Abend</td><td>Deutsch.</td></tr>
            <tr><td>Heute Abend</td><td><strong>lerne</strong></td><td>ich</td><td>Deutsch. (inversion !)</td></tr>
            <tr><td>Wir</td><td><strong>müssen</strong></td><td>morgen früh</td><td><strong>aufstehen</strong>.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    examples: [
      { de: 'Morgen fahre ich mit dem Zug nach München.', fr: 'Demain, je vais en train à Munich. (Le sujet passe après le verbe).' },
      { de: 'Kommst du heute Abend mit?', fr: 'Viens-tu avec nous ce soir ? (Question fermée : verbe en position 1).' }
    ]
  },
  // A2
  {
    id: 'gs_a2_dativ', level: 'A2', title: '3. Le Dativ (Articles, Pronoms & Verbes au Datif)',
    rule: 'Le Dativ répond à la question Wem? (à qui ?). Au pluriel, on ajoute -n au nom (s’il ne finit pas déjà par -n ou -s). Verbes courants au Datif : helfen, danken, gefallen, gehören, schmecken, passen.',
    tableHtml: `
      <div class="gram-table-wrap">
        <table class="gram-table">
          <thead><tr><th>Genre</th><th>Article Dativ</th><th>Pronoms personnels (Nom → Dat)</th></tr></thead>
          <tbody>
            <tr><td>Masculin / Neutre</td><td><strong>dem / einem / keinem</strong></td><td>ich → <strong>mir</strong> · du → <strong>dir</strong></td></tr>
            <tr><td>Féminin</td><td><strong>der / einer / keiner</strong></td><td>er/es → <strong>ihm</strong> · sie → <strong>ihr</strong></td></tr>
            <tr><td>Pluriel</td><td><strong>den (+ -n) / keinen (+ -n)</strong></td><td>wir → <strong>uns</strong> · ihr → <strong>euch</strong> · sie/Sie → <strong>ihnen/Ihnen</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    examples: [
      { de: 'Ich helfe dem Freund (Masc.) und den Kindern (Pl.).', fr: 'J’aide l’ami et les enfants.' },
      { de: 'Wie gefällt dir die neue Wohnung? — Sie gefällt mir sehr!', fr: 'Comment te plaît le nouvel appartement ? — Il me plaît beaucoup !' }
    ]
  },
  {
    id: 'gs_a2_prep', level: 'A2', title: '4. Prépositions du Datif & Prépositions mixtes (Wechselpräpositionen)',
    rule: '1) Toujours + Dativ : aus, bei, mit, nach, seit, von, zu.\n2) Prépositions mixtes (in, an, auf, unter, über, vor, hinter, neben, zwischen) : Wo? (position fixe / lieu où l’on est) → DATIV | Wohin? (mouvement vers un lieu) → AKKUSATIV.',
    tableHtml: '',
    examples: [
      { de: 'Wo? Das Buch liegt auf dem Tisch (Dativ — position).', fr: 'Où ? Le livre est posé sur la table.' },
      { de: 'Wohin? Ich lege das Buch auf den Tisch (Akkusativ — mouvement).', fr: 'Où (vers) ? Je pose le livre sur la table.' },
      { de: 'Ich fahre mit dem Bus (Dativ) zu meiner Freundin (Dativ).', fr: 'Je vais en bus chez mon amie.' }
    ]
  },
  {
    id: 'gs_a2_sub', level: 'A2', title: '5. Propositions subordonnées : weil, dass, wenn',
    rule: 'Les conjonctions weil (parce que), dass (que) et wenn (quand / si) rejettent le verbe conjugué TOUT À LA FIN de la subordonnée. On met toujours une virgule avant la conjonction.',
    tableHtml: '',
    examples: [
      { de: 'Ich bleibe heute zu Hause, weil ich krank bin.', fr: 'Je reste à la maison aujourd’hui parce que je suis malade.' },
      { de: 'Wenn ich Zeit habe, gehe ich ins Fitnessstudio.', fr: 'Quand j’ai le temps, je vais à la salle de sport. (Subordonnée en pos. 1 → verbe principal juste après la virgule).' }
    ]
  },
  // B1.1
  {
    id: 'gs_b1_adj', level: 'B1.1', title: '6. Déclinaison de l’adjectif épithète (Adjektivdeklination)',
    rule: 'Quand l’adjectif est placé devant un nom, sa terminaison dépend de l’article qui le précède :\n• Après article défini (der/die/das) : seulement -e (Nominatif sg. + Akk. fém./neutre) ou -en (partout ailleurs).\n• Après article indéfini (ein/kein/mein) : l’adjectif porte la marque du genre au Nominatif/Accusatif (-er, -e, -es), et -en au Datif/Génitif/Pluriel.',
    tableHtml: `
      <div class="gram-table-wrap">
        <table class="gram-table">
          <thead><tr><th>Cas</th><th>Masculin</th><th>Féminin</th><th>Neutre</th><th>Pluriel</th></tr></thead>
          <tbody>
            <tr><td><strong>Nom. (déf. / indéf.)</strong></td><td>der neu<strong>e</strong> / ein neu<strong>er</strong></td><td>die neu<strong>e</strong> / eine neu<strong>e</strong></td><td>das neu<strong>e</strong> / ein neu<strong>es</strong></td><td>die neu<strong>en</strong> / keine neu<strong>en</strong></td></tr>
            <tr><td><strong>Akk. (déf. / indéf.)</strong></td><td>den neu<strong>en</strong> / einen neu<strong>en</strong></td><td>die neu<strong>e</strong> / eine neu<strong>e</strong></td><td>das neu<strong>e</strong> / ein neu<strong>es</strong></td><td>die neu<strong>en</strong> / keine neu<strong>en</strong></td></tr>
            <tr><td><strong>Dat. (tous articles)</strong></td><td>dem/einem neu<strong>en</strong></td><td>der/einer neu<strong>en</strong></td><td>dem/einem neu<strong>en</strong></td><td>den/keinen neu<strong>en</strong> (+ -n)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    examples: [
      { de: 'Ich habe einen interessanten Artikel (Akk. masc.) gelesen.', fr: 'J’ai lu un article intéressant.' },
      { de: 'Wir wohnen in einer ruhigen Straße (Dat. fém.).', fr: 'Nous habitons dans une rue calme.' }
    ]
  },
  {
    id: 'gs_b1_conn', level: 'B1.1', title: '7. Connecteurs B1.1 : obwohl vs trotzdem, deshalb & doubles connecteurs',
    rule: '• obwohl (bien que) = subordonnée → verbe conjugué à la FIN.\n• trotzdem (pourtant) & deshalb (c’est pourquoi) = adverbes en Position 1 → inversion sujet-verbe.\n• Doubles connecteurs : sowohl ... als auch (aussi bien ... que), nicht nur ... sondern auch (non seulement ... mais aussi), entweder ... oder (soit ... soit), zwar ... aber (certes ... mais).',
    tableHtml: '',
    examples: [
      { de: 'Obwohl es regnet, gehen wir spazieren.', fr: 'Bien qu’il pleuve, nous allons nous promener.' },
      { de: 'Es regnet, trotzdem gehen wir spazieren.', fr: 'Il pleut, pourtant nous allons nous promener.' },
      { de: 'Sie spricht nicht nur Deutsch, sondern auch Spanisch.', fr: 'Elle parle non seulement allemand, mais aussi espagnol.' }
    ]
  },
  {
    id: 'gs_b1_gen', level: 'B1.1', title: '8. Le Genitiv & ses prépositions (wegen, trotz, während, statt)',
    rule: 'Le Genitiv indique l’appartenance ou suit les prépositions wegen (à cause de), trotz (malgré), während (pendant) et statt/anstatt (au lieu de). Au masculin et neutre, l’article devient des/eines et le nom prend -s ou -es.',
    tableHtml: '',
    examples: [
      { de: 'Wegen des schlechten Wetters (Neutre) bleiben wir zu Hause.', fr: 'À cause du mauvais temps, nous restons à la maison.' },
      { de: 'Trotz der Verspätung (Fém.) habe ich den Anschlusszug erreicht.', fr: 'Malgré le retard, j’ai attrapé la correspondance.' }
    ]
  },
  {
    id: 'gs_b1_rel_inf', level: 'B1.1', title: '9. Propositions relatives & Propositions infinitives (um ... zu, ohne ... zu)',
    rule: '• Relative : le pronom relatif (der, die, das, den, dem, denen...) prend le GENRE de l’antécédent, mais le CAS exigé par le verbe de la relative (verbe à la fin).\n• Infinitive : quand le sujet est identique dans les deux propositions, on utilise um ... zu (pour / afin de), ohne ... zu (sans), anstatt ... zu (au lieu de) + infinitif à la fin.',
    tableHtml: '',
    examples: [
      { de: 'Das ist der Kollege, dem (Dat.) ich gestern geholfen habe.', fr: 'C’est le collègue que j’ai aidé hier. (helfen + Dativ → dem).' },
      { de: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', fr: 'J’apprends l’allemand pour travailler en Allemagne.' }
    ]
  },
  {
    id: 'g_k2',
    level: 'B1.1',
    title: '10. Le Konjunktiv II (souhaits, politesse, hypothèses)',
    rule: '• Formation : Präteritum + terminaisons (-e, -est, -e, -en, -et, -en) + Umlaut (ä, ö, ü) sur les voyelles a, o, u pour les verbes forts et modaux.\n• Auxiliaires & modaux : on utilise la forme directe (wäre, hätte, würde, könnte, müsste, sollte, dürfte).\n• Autres verbes : au quotidien, on utilise la forme périphrastique würde + Infinitiv en fin de phrase.\n• Emplois principaux : demande polie, conseil (sollte / an deiner Stelle würde ich...), souhait irréel (wenn... doch / nur!), hypothèse irréelle (wenn..., dann...).',
    tableHtml: '<table class="gram-table"><thead><tr><th>Pronom</th><th>sein</th><th>haben</th><th>werden</th><th>können</th><th>müssen</th><th>sollen</th></tr></thead><tbody><tr><td>ich</td><td>wäre</td><td>hätte</td><td>würde</td><td>könnte</td><td>müsste</td><td>sollte</td></tr><tr><td>du</td><td>wärst</td><td>hättest</td><td>würdest</td><td>könntest</td><td>müsstest</td><td>solltest</td></tr><tr><td>er/sie/es</td><td>wäre</td><td>hätte</td><td>würde</td><td>könnte</td><td>müsste</td><td>sollte</td></tr><tr><td>wir</td><td>wären</td><td>hätten</td><td>würden</td><td>könnten</td><td>müssten</td><td>sollten</td></tr><tr><td>ihr</td><td>wärt</td><td>hättet</td><td>würdet</td><td>könntet</td><td>müsstet</td><td>solltet</td></tr><tr><td>sie/Sie</td><td>wären</td><td>hätten</td><td>würden</td><td>könnten</td><td>müssten</td><td>sollten</td></tr></tbody></table>',
    examples: [
      { de: 'Könnten Sie mir bitte helfen?', fr: 'Pourriez-vous m’aider, s’il vous plaît ? (politesse)' },
      { de: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.', fr: 'Si j’avais plus de temps, je lirais davantage. (hypothèse irréelle)' },
      { de: 'Du solltest mehr schlafen.', fr: 'Tu devrais dormir davantage. (conseil)' }
    ]
  }
];

// Banque de 52 exercices de grammaire commentés
window.GRAM_EXERCISES = [
  // A1 (12)
  { id: 'ge01', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Ich trinke morgens immer ___ Kaffee. (der Kaffee — Akkusativ)', answer: 'einen', options: ['einen', 'ein', 'einem', 'einer'], explanation: '« trinken » demande l’Akkusativ. Au masculin, l’article indéfini devient « einen ».' },
  { id: 'ge02', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Wir haben heute leider ___ Zeit. (die Zeit — Akkusativ)', answer: 'keine', options: ['keine', 'kein', 'keinen', 'keiner'], explanation: '« die Zeit » est féminin : à l’Akkusativ féminin, la négation est « keine ».' },
  { id: 'ge03', level: 'A1', topic: 'Cas & Prépositions', prompt: '___ Tisch im Wohnzimmer ist sehr groß. (der Tisch — Nominativ)', answer: 'Der', options: ['Der', 'Den', 'Dem', 'Das'], explanation: '« Der Tisch » est le sujet de la phrase → Nominativ masculin : Der.' },
  { id: 'ge04', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Sie sucht ___ neuen Schlüssel. (der Schlüssel — Akkusativ)', answer: 'den', options: ['den', 'der', 'dem', 'das'], explanation: '« suchen » demande l’Akkusativ : masculin défini → den.' },
  { id: 'ge05', level: 'A1', topic: 'Ordre des mots & Connecteurs', prompt: 'Complète : « Heute Abend ___ wir ins Kino. » (gehen)', answer: 'gehen', options: ['gehen', 'wir gehen', 'gehst', 'gegangen'], explanation: '« Heute Abend » occupe la Position 1 : le verbe conjugué « gehen » doit obligatoirement être en Position 2.' },
  { id: 'ge06', level: 'A1', topic: 'Ordre des mots & Connecteurs', prompt: 'Complète : « Ich möchte kommen, ___ ich habe keine Zeit. »', answer: 'aber', options: ['aber', 'weil', 'dass', 'obwohl'], explanation: '« aber » (mais) occupe la position 0 et ne change pas l’ordre normal sujet + verbe.' },
  { id: 'ge07', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Hast du ___ Bruder oder eine Schwester? (der Bruder)', answer: 'einen', options: ['einen', 'ein', 'einem', 'der'], explanation: '« haben » gouverne toujours l’Akkusativ → masculin : einen Bruder.' },
  { id: 'ge08', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Das Kind isst ___ Apfel. (der Apfel)', answer: 'einen', options: ['einen', 'ein', 'einem', 'eine'], explanation: '« der Apfel » est masculin : à l’Akkusativ → einen Apfel.' },
  { id: 'ge09', level: 'A1', topic: 'Ordre des mots & Connecteurs', prompt: 'Question fermée : « ___ Sie aus Frankreich? »', answer: 'Kommen', options: ['Kommen', 'Sie kommen', 'Kommt', 'Kommst'], explanation: 'Dans une question sans mot interrogatif (Ja/Nein-Frage), le verbe conjugué se place en Position 1.' },
  { id: 'ge10', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Ich kaufe ___ Buch für meinen Freund. (das Buch)', answer: 'ein', options: ['ein', 'einen', 'eine', 'einem'], explanation: '« das Buch » est neutre : au Nominativ comme à l’Akkusativ, l’article indéfini est « ein ».' },
  { id: 'ge11', level: 'A1', topic: 'Ordre des mots & Connecteurs', prompt: 'Complète : « Wir müssen heute im Supermarkt ___. » (einkaufen)', answer: 'einkaufen', options: ['einkaufen', 'kaufen ein', 'eingekauft', 'einzukaufen'], explanation: 'Avec un verbe de modalité (müssen), le verbe séparable reste soudé à l’infinitif en fin de phrase.' },
  { id: 'ge12', level: 'A1', topic: 'Cas & Prépositions', prompt: 'Er hat ___ Auto, er fährt immer Fahrrad. (das Auto)', answer: 'kein', options: ['kein', 'keinen', 'keine', 'keinem'], explanation: '« das Auto » est neutre → Akkusativ neutre : kein Auto.' },

  // A2 (18)
  { id: 'ge13', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Ich fahre jeden Morgen mit ___ Bus zur Arbeit. (der Bus)', answer: 'dem', options: ['dem', 'den', 'der', 'das'], explanation: 'La préposition « mit » demande toujours le Dativ. Au masculin, « der » devient « dem ».' },
  { id: 'ge14', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Kannst du ___ bitte bei den Hausaufgaben helfen? (ich)', answer: 'mir', options: ['mir', 'mich', 'ich', 'meiner'], explanation: 'Le verbe « helfen » demande toujours le Dativ : pronom « ich » au Dativ → mir.' },
  { id: 'ge15', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Wo ist mein Handy? — Es liegt auf ___ Tisch. (der Tisch — Wo?)', answer: 'dem', options: ['dem', 'den', 'der', 'das'], explanation: 'Question « Wo? » (position fixe sans déplacement) → Wechselpräposition + Dativ : auf dem Tisch.' },
  { id: 'ge16', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Ich lege das Handy auf ___ Tisch. (der Tisch — Wohin?)', answer: 'den', options: ['den', 'dem', 'der', 'das'], explanation: 'Question « Wohin? » (mouvement vers un lieu) → Wechselpräposition + Akkusativ : auf den Tisch.' },
  { id: 'ge17', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Wir gehen heute Abend in ___ Kino. (das Kino — Wohin?)', answer: 'das', options: ['das', 'dem', 'den', 'der'], explanation: 'Mouvement (Wohin?) + neutre (das Kino) → Akkusativ : in das (ins) Kino.' },
  { id: 'ge18', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Sie arbeitet seit ___ Jahr in dieser Firma. (das Jahr)', answer: 'einem', options: ['einem', 'ein', 'einen', 'einer'], explanation: '« seit » gouverne toujours le Dativ. Au neutre, « ein » devient « einem ».' },
  { id: 'ge19', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Die Lehrerin erklärt ___ Schülern die Grammatik. (die Schüler — Pl.)', answer: 'den', options: ['den', 'die', 'dem', 'der'], explanation: 'Dativ pluriel : article « den » + terminaison -n au nom (den Schülern).' },
  { id: 'ge20', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Das Geschenk ist für ___ Mutter. (meine Mutter)', answer: 'meine', options: ['meine', 'meiner', 'meinem', 'meinen'], explanation: 'La préposition « für » demande toujours l’Akkusativ → féminin : meine Mutter.' },
  { id: 'ge21', level: 'A2', topic: 'Ordre des mots & Connecteurs', prompt: 'Ich bleibe im Bett, weil ich starke Kopfschmerzen ___. (haben)', answer: 'habe', options: ['habe', 'hat', 'haben', 'bin'], explanation: '« weil » introduit une subordonnée : le verbe conjugué « habe » va tout à la fin.' },
  { id: 'ge22', level: 'A2', topic: 'Ordre des mots & Connecteurs', prompt: 'Ich hoffe, ___ du morgen pünktlich kommst.', answer: 'dass', options: ['dass', 'das', 'weil', 'ob'], explanation: 'La conjonction de subordination s’écrit avec deux s : « dass » (que).' },
  { id: 'ge23', level: 'A2', topic: 'Ordre des mots & Connecteurs', prompt: 'Es regnet stark, ___ nehme ich heute ein Taxi.', answer: 'deswegen', options: ['deswegen', 'weil', 'obwohl', 'dass'], explanation: '« deswegen » (c’est pourquoi) est en Position 1 et entraîne l’inversion : deswegen nehme ich...' },
  { id: 'ge24', level: 'A2', topic: 'Ordre des mots & Connecteurs', prompt: '___ ich nach Hause komme, koche ich erst einmal Tee.', answer: 'Wenn', options: ['Wenn', 'Wann', 'Dass', 'Denn'], explanation: 'Pour exprimer une action répétée ou future (« quand / lorsque »), on utilise « wenn » (et non « wann » qui sert aux questions).' },
  { id: 'ge25', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Ich komme gerade aus ___ Supermarkt. (der Supermarkt)', answer: 'dem', options: ['dem', 'den', 'der', 'das'], explanation: '« aus » demande toujours le Dativ → masculin : aus dem Supermarkt.' },
  { id: 'ge26', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Wie schmeckt ___ der Kuchen? (ihr — vous)', answer: 'euch', options: ['euch', 'ihr', 'uns', 'ihnen'], explanation: '« schmecken » gouverne le Dativ. Le pronom « ihr » au Dativ est « euch ».' },
  { id: 'ge27', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Die Lampe hängt über ___ Esstisch. (der Esstisch — Wo?)', answer: 'dem', options: ['dem', 'den', 'der', 'das'], explanation: 'Position fixe (Wo?) au-dessus de la table → über + Dativ : über dem Esstisch.' },
  { id: 'ge28', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Ich hänge das Bild an ___ Wand. (die Wand — Wohin?)', answer: 'die', options: ['die', 'der', 'dem', 'den'], explanation: 'Action de placer/accrocher (Wohin?) + féminin (die Wand) → Akkusativ : an die Wand.' },
  { id: 'ge29', level: 'A2', topic: 'Ordre des mots & Connecteurs', prompt: 'Er lernt Deutsch, ___ er in Wien studieren möchte.', answer: 'weil', options: ['weil', 'deshalb', 'trotzdem', 'aber'], explanation: 'Le verbe conjugué « möchte » est rejeté à la fin → il faut une conjonction de subordination : « weil ».' },
  { id: 'ge30', level: 'A2', topic: 'Cas & Prépositions', prompt: 'Wir fahren nach dem Kurs zu ___ Arzt. (der Arzt)', answer: 'dem', options: ['dem', 'den', 'der', 'das'], explanation: '« zu » demande toujours le Dativ → zu dem (zum) Arzt.' },

  // B1.1 (22)
  { id: 'ge31', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Ich habe gestern einen ___ Film gesehen. (interessant — Akk. masc.)', answer: 'interessanten', options: ['interessanten', 'interessanter', 'interessante', 'interessantes'], explanation: 'Après l’article indéfini « einen » à l’Akkusativ masculin, l’adjectif prend toujours -en : einen interessanten Film.' },
  { id: 'ge32', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Das ___ Auto gehört meinem Nachbarn. (neu — Nom. neutre)', answer: 'neue', options: ['neue', 'neues', 'neuen', 'neuer'], explanation: 'Après l’article défini « das » au Nominativ neutre, l’adjectif prend simplement -e : das neue Auto.' },
  { id: 'ge33', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Sie hat sich ein ___ Kleid gekauft. (schön — Akk. neutre)', answer: 'schönes', options: ['schönes', 'schöne', 'schönen', 'schöner'], explanation: 'Après « ein » (qui ne montre pas le genre neutre), l’adjectif porte la marque -es : ein schönes Kleid.' },
  { id: 'ge34', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Wir wohnen in einer ___ Wohnung. (groß — Dat. fém.)', answer: 'großen', options: ['großen', 'große', 'großer', 'großes'], explanation: 'Au Dativ (après einer), l’adjectif prend toujours -en : in einer großen Wohnung.' },
  { id: 'ge35', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Die ___ Kollegen haben mir sehr geholfen. (nett — Nom. Pl.)', answer: 'netten', options: ['netten', 'nette', 'netter', 'nettes'], explanation: 'Après l’article défini au pluriel (die), l’adjectif prend toujours -en : die netten Kollegen.' },
  { id: 'ge36', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Er ist ein ___ Mitarbeiter. (zuverlässig — Nom. masc.)', answer: 'zuverlässiger', options: ['zuverlässiger', 'zuverlässige', 'zuverlässigen', 'zuverlässiges'], explanation: 'Après « ein » au Nominativ masculin, l’adjectif porte la marque -er de « der » : ein zuverlässiger Mitarbeiter.' },
  { id: 'ge37', level: 'B1.1', topic: "Déclinaison de l'adjectif", prompt: 'Ich trinke morgens gern ___ Kaffee. (schwarz — sans article, Akk. masc.)', answer: 'schwarzen', options: ['schwarzen', 'schwarzer', 'schwarze', 'schwarzes'], explanation: 'Sans article (article zéro), l’adjectif porte lui-même la marque du cas → Akkusativ masculin (-den) : schwarzen Kaffee.' },
  { id: 'ge38', level: 'B1.1', topic: 'Ordre des mots & Connecteurs', prompt: '___ er viel gelernt hat, war er vor der Prüfung nervös.', answer: 'Obwohl', options: ['Obwohl', 'Trotzdem', 'Deshalb', 'Während'], explanation: 'Le verbe conjugué « hat » est à la fin de la subordonnée de concession → « Obwohl » (Bien que).' },
  { id: 'ge39', level: 'B1.1', topic: 'Ordre des mots & Connecteurs', prompt: 'Er hat viel gelernt, ___ war er vor der Prüfung nervös.', answer: 'trotzdem', options: ['trotzdem', 'obwohl', 'weil', 'falls'], explanation: 'Le verbe conjugué « war » est juste après l’adverbe (Position 2) → « trotzdem » (pourtant).' },
  { id: 'ge40', level: 'B1.1', topic: 'Ordre des mots & Connecteurs', prompt: 'Ruf mich bitte an, ___ du früher fertig bist.', answer: 'falls', options: ['falls', 'trotzdem', 'deshalb', 'sondern'], explanation: '« falls » (au cas où / si) introduit une condition éventuelle avec rejet du verbe à la fin.' },
  { id: 'ge41', level: 'B1.1', topic: 'Ordre des mots & Connecteurs', prompt: 'Sie spricht ___ Englisch als auch Französisch fließend.', answer: 'sowohl', options: ['sowohl', 'nicht nur', 'entweder', 'zwar'], explanation: 'Le double connecteur « sowohl ... als auch » signifie « aussi bien ... que ».' },
  { id: 'ge42', level: 'B1.1', topic: 'Ordre des mots & Connecteurs', prompt: 'Das Hotel liegt nicht nur zentral, ___ es ist auch sehr günstig.', answer: 'sondern', options: ['sondern', 'aber', 'oder', 'als auch'], explanation: 'Le double connecteur « nicht nur ... sondern auch » signifie « non seulement ... mais aussi ».' },
  { id: 'ge43', level: 'B1.1', topic: 'Cas & Prépositions', prompt: 'Wegen ___ starken Regens fällt das Spiel aus. (der Regen — Genitiv)', answer: 'des', options: ['des', 'dem', 'den', 'der'], explanation: '« wegen » gouverne le Genitiv : masculin → des starken Regens.' },
  { id: 'ge44', level: 'B1.1', topic: 'Cas & Prépositions', prompt: 'Trotz ___ hohen Preise fahren viele Leute in den Urlaub. (die Preise — Genitiv Pl.)', answer: 'der', options: ['der', 'den', 'die', 'des'], explanation: '« trotz » + Genitiv pluriel → article « der » : trotz der hohen Preise.' },
  { id: 'ge45', level: 'B1.1', topic: 'Cas & Prépositions', prompt: 'Ich interessiere mich sehr ___ deutsche Geschichte. (sich interessieren)', answer: 'für', options: ['für', 'über', 'an', 'auf'], explanation: 'Rection verbale B1 : « sich interessieren für + Akkusativ ».' },
  { id: 'ge46', level: 'B1.1', topic: 'Cas & Prépositions', prompt: 'Wir müssen auf eine gesunde Ernährung ___. (achten)', answer: 'achten', options: ['achten', 'verzichten', 'teilnehmen', 'kümmern'], explanation: '« achten auf + Akkusativ » = faire attention à / veiller à.' },
  { id: 'ge47', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Das ist der Kollege, ___ mir bei dem Projekt geholfen hat. (Nominativ masc.)', answer: 'der', options: ['der', 'den', 'dem', 'welchen'], explanation: 'Antécédent masculin singulier (der Kollege) + fonction sujet dans la relative → Nominativ : der.' },
  { id: 'ge48', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Kennst du die Frau, ___ wir gestern im Café getroffen haben? (Akkusativ fém.)', answer: 'die', options: ['die', 'der', 'dem', 'den'], explanation: 'Antécédent féminin (die Frau) + COD de « treffen » (Akkusativ) → die.' },
  { id: 'ge49', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Das ist das Buch, ___ ich dir empfohlen habe. (Akkusativ neutre)', answer: 'das', options: ['das', 'dem', 'der', 'den'], explanation: 'Antécédent neutre (das Buch) + COD de « empfehlen » → Akkusativ neutre : das.' },
  { id: 'ge50', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Die Freunde, ___ wir geholfen haben, waren sehr dankbar. (Dativ Pl.)', answer: 'denen', options: ['denen', 'die', 'den', 'der'], explanation: 'Au Dativ pluriel, le pronom relatif est « denen » (helfen + Dativ).' },
  { id: 'ge51', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Ich spare Geld, ___ nächsten Sommer eine Reise zu machen.', answer: 'um', options: ['um', 'ohne', 'anstatt', 'damit'], explanation: 'Même sujet + but (« pour / afin de ») → construction infinitive « um ... zu + Infinitiv ».' },
  { id: 'ge52', level: 'B1.1', topic: 'Relatives & Infinitif', prompt: 'Er ist aus dem Haus gegangen, ___ sich zu verabschieden.', answer: 'ohne', options: ['ohne', 'um', 'anstatt', 'weil'], explanation: '« ohne ... zu + Infinitiv » signifie « sans + infinitif » (sans dire au revoir).' }
];
