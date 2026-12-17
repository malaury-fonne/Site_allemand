window.VERB_TABLES = [
  // Auxiliaires (3)
  {
    infinitive: 'sein', level: 'A1', category: 'Auxiliaires', meaning: 'être', aux: 'ist', partizip2: 'gewesen',
    note: 'Verbe très irrégulier. Sert d’auxiliaire au Perfekt pour les verbes de déplacement et de changement d’état.',
    praesens: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
    praeteritum: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
    konjunktiv2: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'],
    imperativ: ['sei!', 'seid!', 'seien Sie!']
  },
  {
    infinitive: 'haben', level: 'A1', category: 'Auxiliaires', meaning: 'avoir', aux: 'hat', partizip2: 'gehabt',
    note: 'Perd le -b- à la 2e et 3e personne du singulier au Präsens (du hast, er hat).',
    praesens: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    praeteritum: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
    konjunktiv2: ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'],
    imperativ: ['hab!', 'habt!', 'haben Sie!']
  },
  {
    infinitive: 'werden', level: 'A2', category: 'Auxiliaires', meaning: 'devenir (aux. futur / passif)', aux: 'ist', partizip2: 'geworden',
    note: 'Alternance e → i aux 2e et 3e pers. du singulier (wirst, wird). Indispensable pour le futur et le passif en B1.',
    praesens: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
    praeteritum: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'],
    konjunktiv2: ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'],
    imperativ: ['werde!', 'werdet!', 'werden Sie!']
  },
  // Modaux (6)
  {
    infinitive: 'können', level: 'A1', category: 'Modaux', meaning: 'pouvoir / savoir faire', aux: 'hat', partizip2: 'gekonnt',
    note: 'Changement de radical ö → a au singulier du Präsens (ich kann, du kannst, er kann) sans terminaison à la 1re et 3e pers.',
    praesens: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
    praeteritum: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'],
    konjunktiv2: ['könnte', 'könntest', 'könnte', 'könnten', 'könntet', 'könnten'],
    imperativ: ['—', '—', '—']
  },
  {
    infinitive: 'müssen', level: 'A1', category: 'Modaux', meaning: 'devoir (obligation)', aux: 'hat', partizip2: 'gemusst',
    note: 'Changement ü → u au singulier (ich muss, du musst, er muss).',
    praesens: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
    praeteritum: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'],
    konjunktiv2: ['müsste', 'müsstest', 'müsste', 'müssten', 'müsstet', 'müssten'],
    imperativ: ['—', '—', '—']
  },
  {
    infinitive: 'dürfen', level: 'A1', category: 'Modaux', meaning: 'avoir le droit / pouvoir', aux: 'hat', partizip2: 'gedurft',
    note: 'Changement ü → a au singulier (ich darf, du darfst, er darf). Attention : « nicht dürfen » = ne pas avoir le droit (interdiction).',
    praesens: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
    praeteritum: ['durfte', 'durftest', 'durfte', 'durften', 'durftet', 'durften'],
    konjunktiv2: ['dürfte', 'dürftest', 'dürfte', 'dürften', 'dürftet', 'dürften'],
    imperativ: ['—', '—', '—']
  },
  {
    infinitive: 'sollen', level: 'A1', category: 'Modaux', meaning: 'devoir (conseil / consigne)', aux: 'hat', partizip2: 'gesollt',
    note: 'Pas de changement de voyelle au singulier, mais pas de terminaison -e / -t à ich/er.',
    praesens: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
    praeteritum: ['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'],
    konjunktiv2: ['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'],
    imperativ: ['—', '—', '—']
  },
  {
    infinitive: 'wollen', level: 'A1', category: 'Modaux', meaning: 'vouloir', aux: 'hat', partizip2: 'gewollt',
    note: 'Changement o → i au singulier (ich will, du willst, er will).',
    praesens: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
    praeteritum: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'],
    konjunktiv2: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'],
    imperativ: ['—', '—', '—']
  },
  {
    infinitive: 'möchten', level: 'A1', category: 'Modaux', meaning: 'aimerait / voudrait (poli)', aux: 'hat', partizip2: 'gemocht (mögen)',
    note: 'Forme du Konjunktiv II de « mögen » utilisée comme présent de politesse (ich möchte, er möchte sans -t).',
    praesens: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
    praeteritum: ['wollte (suppl.)', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'],
    konjunktiv2: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
    imperativ: ['—', '—', '—']
  },
  // Réguliers (4)
  {
    infinitive: 'machen', level: 'A1', category: 'Réguliers', meaning: 'faire', aux: 'hat', partizip2: 'gemacht',
    note: 'Modèle type du verbe faible (régulier) : radical mach- + terminaisons -e, -st, -t, -en, -t, -en.',
    praesens: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'],
    praeteritum: ['machte', 'machtest', 'machte', 'machten', 'machtet', 'machten'],
    konjunktiv2: ['würde machen', 'würdest machen', 'würde machen', 'würden machen', 'würdet machen', 'würden machen'],
    imperativ: ['mach(e)!', 'macht!', 'machen Sie!']
  },
  {
    infinitive: 'arbeiten', level: 'A1', category: 'Réguliers', meaning: 'travailler', aux: 'hat', partizip2: 'gearbeitet',
    note: 'Radical terminé en -t : ajout d’un -e- de liaison aux 2e/3e pers. sg. et 2e pers. pl. (arbeitest, arbeitet).',
    praesens: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
    praeteritum: ['arbeitete', 'arbeitetest', 'arbeitete', 'arbeiteten', 'arbeitetet', 'arbeiteten'],
    konjunktiv2: ['würde arbeiten', 'würdest arbeiten', 'würde arbeiten', 'würden arbeiten', 'würdet arbeiten', 'würden arbeiten'],
    imperativ: ['arbeite!', 'arbeitet!', 'arbeiten Sie!']
  },
  {
    infinitive: 'lernen', level: 'A1', category: 'Réguliers', meaning: 'apprendre', aux: 'hat', partizip2: 'gelernt',
    note: 'Verbe régulier standard avec auxiliaire haben.',
    praesens: ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'],
    praeteritum: ['lernte', 'lerntest', 'lernte', 'lernten', 'lerntet', 'lernten'],
    konjunktiv2: ['würde lernen', 'würdest lernen', 'würde lernen', 'würden lernen', 'würdet lernen', 'würden lernen'],
    imperativ: ['lern(e)!', 'lernt!', 'lernen Sie!']
  },
  {
    infinitive: 'wohnen', level: 'A1', category: 'Réguliers', meaning: 'habiter', aux: 'hat', partizip2: 'gewohnt',
    note: 'Verbe régulier standard avec auxiliaire haben.',
    praesens: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'],
    praeteritum: ['wohnte', 'wohntest', 'wohnte', 'wohnten', 'wohntet', 'wohnten'],
    konjunktiv2: ['würde wohnen', 'würdest wohnen', 'würde wohnen', 'würden wohnen', 'würdet wohnen', 'würden wohnen'],
    imperativ: ['wohn(e)!', 'wohnt!', 'wohnen Sie!']
  },
  // Irréguliers / Forts (11)
  {
    infinitive: 'gehen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'aller (à pied)', aux: 'ist', partizip2: 'gegangen',
    note: 'Déplacement → auxiliaire sein au Perfekt (ich bin gegangen). Radical fort ging- au Präteritum.',
    praesens: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'],
    praeteritum: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'],
    konjunktiv2: ['ginge / würde gehen', 'gingest', 'ginge', 'gingen', 'ginget', 'gingen'],
    imperativ: ['geh(e)!', 'geht!', 'gehen Sie!']
  },
  {
    infinitive: 'kommen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'venir', aux: 'ist', partizip2: 'gekommen',
    note: 'Auxiliaire sein au Perfekt (er ist gekommen).',
    praesens: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'],
    praeteritum: ['kam', 'kamst', 'kam', 'kamen', 'kamt', 'kamen'],
    konjunktiv2: ['käme / würde kommen', 'kämst', 'käme', 'kämen', 'kämt', 'kämen'],
    imperativ: ['komm(e)!', 'kommt!', 'kommen Sie!']
  },
  {
    infinitive: 'fahren', level: 'A1', category: 'Irréguliers / Forts', meaning: 'aller (véhicule) / conduire', aux: 'ist', partizip2: 'gefahren',
    note: 'Umlaut a → ä à du et er/sie/es (fährst, fährt). Auxiliaire sein au Perfekt.',
    praesens: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
    praeteritum: ['fuhr', 'fuhrst', 'fuhr', 'fuhren', 'fuhrt', 'fuhren'],
    konjunktiv2: ['führe / würde fahren', 'führst', 'führe', 'führen', 'führt', 'führen'],
    imperativ: ['fahr(e)!', 'fahrt!', 'fahren Sie!']
  },
  {
    infinitive: 'sprechen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'parler', aux: 'hat', partizip2: 'gesprochen',
    note: 'Alternance e → i à du/er/sie/es et à l’impératif singulier (sprichst, spricht, sprich!).',
    praesens: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'],
    praeteritum: ['sprach', 'sprachst', 'sprach', 'sprachen', 'spracht', 'sprachen'],
    konjunktiv2: ['spräche / würde sprechen', 'sprächst', 'spräche', 'sprächen', 'sprächt', 'sprächen'],
    imperativ: ['sprich!', 'sprecht!', 'sprechen Sie!']
  },
  {
    infinitive: 'lesen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'lire', aux: 'hat', partizip2: 'gelesen',
    note: 'Alternance e → ie à du/er/sie/es (du liest, er liest).',
    praesens: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
    praeteritum: ['las', 'lasest', 'las', 'lasen', 'last', 'lasen'],
    konjunktiv2: ['läse / würde lesen', 'läsest', 'läse', 'läsen', 'läst', 'läsen'],
    imperativ: ['lies!', 'lest!', 'lesen Sie!']
  },
  {
    infinitive: 'geben', level: 'A1', category: 'Irréguliers / Forts', meaning: 'donner', aux: 'hat', partizip2: 'gegeben',
    note: 'Alternance e → i (du gibst, er gibt, es gibt).',
    praesens: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'],
    praeteritum: ['gab', 'gabst', 'gab', 'gaben', 'gabt', 'gaben'],
    konjunktiv2: ['gäbe / würde geben', 'gäbst', 'gäbe', 'gäben', 'gäbt', 'gäben'],
    imperativ: ['gib!', 'gebt!', 'geben Sie!']
  },
  {
    infinitive: 'nehmen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'prendre', aux: 'hat', partizip2: 'genommen',
    note: 'Double changement au singulier : e → i et -hm- → -mm- (du nimmst, er nimmt, nimm!).',
    praesens: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'],
    praeteritum: ['nahm', 'nahmst', 'nahm', 'nahmen', 'nahmt', 'nahmen'],
    konjunktiv2: ['nähme / würde nehmen', 'nähmst', 'nähme', 'nähmen', 'nähmt', 'nähmen'],
    imperativ: ['nimm!', 'nehmt!', 'nehmen Sie!']
  },
  {
    infinitive: 'sehen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'voir / regarder', aux: 'hat', partizip2: 'gesehen',
    note: 'Alternance e → ie à du/er/sie/es (siehst, sieht, sieh!).',
    praesens: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
    praeteritum: ['sah', 'sahst', 'sah', 'sahen', 'saht', 'sahen'],
    konjunktiv2: ['sähe / würde sehen', 'sähst', 'sähe', 'sähen', 'säht', 'sähen'],
    imperativ: ['sieh!', 'seht!', 'sehen Sie!']
  },
  {
    infinitive: 'schlafen', level: 'A1', category: 'Irréguliers / Forts', meaning: 'dormir', aux: 'hat', partizip2: 'geschlafen',
    note: 'Umlaut a → ä à du et er/sie/es (schläfst, schläft).',
    praesens: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'],
    praeteritum: ['schlief', 'schliefst', 'schlief', 'schliefen', 'schlieft', 'schliefen'],
    konjunktiv2: ['schliefe / würde schlafen', 'schliefst', 'schliefe', 'schliefen', 'schlieft', 'schliefen'],
    imperativ: ['schlaf(e)!', 'schlaft!', 'schlafen Sie!']
  },
  {
    infinitive: 'helfen', level: 'A2', category: 'Irréguliers / Forts', meaning: 'aider (+ Dativ)', aux: 'hat', partizip2: 'geholfen',
    note: 'Alternance e → i (hilfst, hilft, hilf!). Gouverne toujours le Dativ (Ich helfe dir).',
    praesens: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'],
    praeteritum: ['half', 'halfst', 'half', 'halfen', 'halft', 'halfen'],
    konjunktiv2: ['hülfe / würde helfen', 'hülfst', 'hülfe', 'hülfen', 'hülft', 'hülfen'],
    imperativ: ['hilf!', 'helft!', 'helfen Sie!']
  },
  {
    infinitive: 'wissen', level: 'A2', category: 'Irréguliers / Forts', meaning: 'savoir (un fait)', aux: 'hat', partizip2: 'gewusst',
    note: 'Verbe mixte : au Präsens singulier, il se conjugue comme un modal (ich weiß, du weißt, er weiß).',
    praesens: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
    praeteritum: ['wusste', 'wusstest', 'wusste', 'wussten', 'wusstet', 'wussten'],
    konjunktiv2: ['wüsste', 'wüsstest', 'wüsste', 'wüssten', 'wüsstet', 'wüssten'],
    imperativ: ['wisse!', 'wisst!', 'wissen Sie!']
  },
  // Séparables (6)
  {
    infinitive: 'einkaufen', level: 'A1', category: 'Séparables', meaning: 'faire les courses', aux: 'hat', partizip2: 'eingekauft',
    note: 'Préfixe séparable ein- rejeté en fin de proposition principale. Au Perfekt, -ge- se place entre le préfixe et le radical (ein-ge-kauft).',
    praesens: ['kaufe ... ein', 'kaufst ... ein', 'kauft ... ein', 'kaufen ... ein', 'kauft ... ein', 'kaufen ... ein'],
    praeteritum: ['kaufte ... ein', 'kauftest ... ein', 'kaufte ... ein', 'kauften ... ein', 'kauftet ... ein', 'kauften ... ein'],
    konjunktiv2: ['würde einkaufen', 'würdest einkaufen', 'würde einkaufen', 'würden einkaufen', 'würdet einkaufen', 'würden einkaufen'],
    imperativ: ['kauf(e) ... ein!', 'kauft ... ein!', 'kaufen Sie ... ein!']
  },
  {
    infinitive: 'anrufen', level: 'A2', category: 'Séparables', meaning: 'appeler au téléphone (+ Akk)', aux: 'hat', partizip2: 'angerufen',
    note: 'Préfixe an- séparable + verbe fort rufen (Partizip II : angerufen).',
    praesens: ['rufe ... an', 'rufst ... an', 'ruft ... an', 'rufen ... an', 'ruft ... an', 'rufen ... an'],
    praeteritum: ['rief ... an', 'riefst ... an', 'rief ... an', 'riefen ... an', 'rieft ... an', 'riefen ... an'],
    konjunktiv2: ['würde anrufen', 'würdest anrufen', 'würde anrufen', 'würden anrufen', 'würdet anrufen', 'würden anrufen'],
    imperativ: ['ruf(e) ... an!', 'ruft ... an!', 'rufen Sie ... an!']
  },
  {
    infinitive: 'aufstehen', level: 'A2', category: 'Séparables', meaning: 'se lever', aux: 'ist', partizip2: 'aufgestanden',
    note: 'Changement de posture → auxiliaire sein au Perfekt (ich bin aufgestanden).',
    praesens: ['stehe ... auf', 'stehst ... auf', 'steht ... auf', 'stehen ... auf', 'steht ... auf', 'stehen ... auf'],
    praeteritum: ['stand ... auf', 'standest ... auf', 'stand ... auf', 'standen ... auf', 'standet ... auf', 'standen ... auf'],
    konjunktiv2: ['würde aufstehen', 'würdest aufstehen', 'würde aufstehen', 'würden aufstehen', 'würdet aufstehen', 'würden aufstehen'],
    imperativ: ['steh(e) ... auf!', 'steht ... auf!', 'stehen Sie ... auf!']
  },
  {
    infinitive: 'fernsehen', level: 'A2', category: 'Séparables', meaning: 'regarder la télévision', aux: 'hat', partizip2: 'ferngesehen',
    note: 'Séparable (fern-) + alternance e → ie (siehst ... fern, sieht ... fern).',
    praesens: ['sehe ... fern', 'siehst ... fern', 'sieht ... fern', 'sehen ... fern', 'seht ... fern', 'sehen ... fern'],
    praeteritum: ['sah ... fern', 'sahst ... fern', 'sah ... fern', 'sahen ... fern', 'saht ... fern', 'sahen ... fern'],
    konjunktiv2: ['würde fernsehen', 'würdest fernsehen', 'würde fernsehen', 'würden fernsehen', 'würdet fernsehen', 'würden fernsehen'],
    imperativ: ['sieh ... fern!', 'seht ... fern!', 'sehen Sie ... fern!']
  },
  {
    infinitive: 'teilnehmen', level: 'B1.1', category: 'Séparables', meaning: 'participer à (an + Dativ)', aux: 'hat', partizip2: 'teilgenommen',
    note: 'Séparable (teil-) + irrégularité de nehmen (nimmst ... teil, nimmt ... teil).',
    praesens: ['nehme ... teil', 'nimmst ... teil', 'nimmt ... teil', 'nehmen ... teil', 'nehmt ... teil', 'nehmen ... teil'],
    praeteritum: ['nahm ... teil', 'nahmst ... teil', 'nahm ... teil', 'nahmen ... teil', 'nahmt ... teil', 'nahmen ... teil'],
    konjunktiv2: ['würde teilnehmen', 'würdest teilnehmen', 'würde teilnehmen', 'würden teilnehmen', 'würdet teilnehmen', 'würden teilnehmen'],
    imperativ: ['nimm ... teil!', 'nehmt ... teil!', 'nehmen Sie ... teil!']
  },
  {
    infinitive: 'vorschlagen', level: 'B1.1', category: 'Séparables', meaning: 'proposer / suggérer', aux: 'hat', partizip2: 'vorgeschlagen',
    note: 'Séparable (vor-) + Umlaut a → ä (schlägst ... vor, schlägt ... vor).',
    praesens: ['schlage ... vor', 'schlägst ... vor', 'schlägt ... vor', 'schlagen ... vor', 'schlagt ... vor', 'schlagen ... vor'],
    praeteritum: ['schlug ... vor', 'schlugst ... vor', 'schlug ... vor', 'schlugen ... vor', 'schlugt ... vor', 'schlugen ... vor'],
    konjunktiv2: ['würde vorschlagen', 'würdest vorschlagen', 'würde vorschlagen', 'würden vorschlagen', 'würdet vorschlagen', 'würden vorschlagen'],
    imperativ: ['schlag(e) ... vor!', 'schlagt ... vor!', 'schlagen Sie ... vor!']
  },
  // Inséparables (4)
  {
    infinitive: 'verstehen', level: 'A1', category: 'Inséparables', meaning: 'comprendre', aux: 'hat', partizip2: 'verstanden',
    note: 'Préfixe inséparable ver- : jamais détaché et jamais de ge- au Partizip II (verstanden).',
    praesens: ['verstehe', 'verstehst', 'versteht', 'verstehen', 'versteht', 'verstehen'],
    praeteritum: ['verstand', 'verstandest', 'verstand', 'verstanden', 'verstandet', 'verstanden'],
    konjunktiv2: ['verstünde / würde verstehen', 'verstündest', 'verstünde', 'verstünden', 'verstündet', 'verstünden'],
    imperativ: ['versteh(e)!', 'versteht!', 'verstehen Sie!']
  },
  {
    infinitive: 'beginnen', level: 'A2', category: 'Inséparables', meaning: 'commencer', aux: 'hat', partizip2: 'begonnen',
    note: 'Préfixe inséparable be- : Partizip II sans ge- (begonnen).',
    praesens: ['beginne', 'beginnst', 'beginnt', 'beginnen', 'beginnt', 'beginnen'],
    praeteritum: ['begann', 'begannst', 'begann', 'begannen', 'begannt', 'begannen'],
    konjunktiv2: ['begänne / würde beginnen', 'begännst', 'begänne', 'begännen', 'begännt', 'begännen'],
    imperativ: ['beginn(e)!', 'beginnt!', 'beginnen Sie!']
  },
  {
    infinitive: 'empfehlen', level: 'B1.1', category: 'Inséparables', meaning: 'recommander', aux: 'hat', partizip2: 'empfohlen',
    note: 'Préfixe inséparable emp- + alternance e → ie (empfiehlst, empfiehlt).',
    praesens: ['empfehle', 'empfiehlst', 'empfiehlt', 'empfehlen', 'empfehlt', 'empfehlen'],
    praeteritum: ['empfahl', 'empfahlst', 'empfahl', 'empfahlen', 'empfahlt', 'empfahlen'],
    konjunktiv2: ['empfähle / würde empfehlen', 'empfählst', 'empfähle', 'empfählen', 'empfählt', 'empfählen'],
    imperativ: ['empfiehl!', 'empfehlt!', 'empfehlen Sie!']
  },
  {
    infinitive: 'entscheiden', level: 'B1.1', category: 'Inséparables', meaning: 'décider', aux: 'hat', partizip2: 'entschieden',
    note: 'Préfixe inséparable ent- : Partizip II sans ge- (entschieden).',
    praesens: ['entscheide', 'entscheidest', 'entscheidet', 'entscheiden', 'entscheidet', 'entscheiden'],
    praeteritum: ['entschied', 'entschiedest', 'entschied', 'entschieden', 'entschiedet', 'entschieden'],
    konjunktiv2: ['entschiede / würde entscheiden', 'entschiedest', 'entschiede', 'entschieden', 'entschiedet', 'entschieden'],
    imperativ: ['entscheide!', 'entscheidet!', 'entscheiden Sie!']
  },
  // Réfléchis (4)
  {
    infinitive: 'sich freuen', level: 'A2', category: 'Réfléchis', meaning: 'se réjouir (auf + A / über + A)', aux: 'hat', partizip2: 'sich gefreut',
    note: 'Pronom réfléchi à l’Accusatif : mich, dich, sich, uns, euch, sich.',
    praesens: ['freue mich', 'freust dich', 'freut sich', 'freuen uns', 'freut euch', 'freuen sich'],
    praeteritum: ['freute mich', 'freutest dich', 'freute sich', 'freuten uns', 'freutet euch', 'freuten sich'],
    konjunktiv2: ['würde mich freuen', 'würdest dich freuen', 'würde sich freuen', 'würden uns freuen', 'würdet euch freuen', 'würden sich freuen'],
    imperativ: ['freu(e) dich!', 'freut euch!', 'freuen Sie sich!']
  },
  {
    infinitive: 'sich interessieren', level: 'A2', category: 'Réfléchis', meaning: "s'intéresser à (für + Akk)", aux: 'hat', partizip2: 'sich interessiert',
    note: 'Verbes en -ieren : jamais de ge- au Partizip II (interessiert).',
    praesens: ['interessiere mich', 'interessierst dich', 'interessiert sich', 'interessieren uns', 'interessiert euch', 'interessieren sich'],
    praeteritum: ['interessierte mich', 'interessiertest dich', 'interessierte sich', 'interessierten uns', 'interessiertet euch', 'interessierten sich'],
    konjunktiv2: ['würde mich interessieren', 'würdest dich interessieren', 'würde sich interessieren', 'würden uns interessieren', 'würdet euch interessieren', 'würden sich interessieren'],
    imperativ: ['interessier(e) dich!', 'interessiert euch!', 'interessieren Sie sich!']
  },
  {
    infinitive: 'sich erinnern', level: 'B1.1', category: 'Réfléchis', meaning: 'se souvenir de (an + Akk)', aux: 'hat', partizip2: 'sich erinnert',
    note: 'Préfixe inséparable er- : Partizip II sans ge- (erinnert).',
    praesens: ['erinnere mich', 'erinnerst dich', 'erinnert sich', 'erinnern uns', 'erinnert euch', 'erinnern sich'],
    praeteritum: ['erinnerte mich', 'erinnertest dich', 'erinnerte sich', 'erinnerten uns', 'erinnertet euch', 'erinnerten sich'],
    konjunktiv2: ['würde mich erinnern', 'würdest dich erinnern', 'würde sich erinnern', 'würden uns erinnern', 'würdet euch erinnern', 'würden sich erinnern'],
    imperativ: ['erinnere dich!', 'erinnert euch!', 'erinnern Sie sich!']
  },
  {
    infinitive: 'sich bewerben', level: 'B1.1', category: 'Réfléchis', meaning: 'postuler (um + Akk / bei + Dat)', aux: 'hat', partizip2: 'sich beworben',
    note: 'Préfixe inséparable be- + alternance e → i (bewirbst dich, bewirbt sich).',
    praesens: ['bewerbe mich', 'bewirbst dich', 'bewirbt sich', 'bewerben uns', 'bewerbt euch', 'bewerben sich'],
    praeteritum: ['bewarb mich', 'bewarbst dich', 'bewarb sich', 'bewarben uns', 'bewarbt euch', 'bewarben sich'],
    konjunktiv2: ['würde mich bewerben', 'würdest dich bewerben', 'würde sich bewerben', 'würden uns bewerben', 'würdet euch bewerben', 'würden sich bewerben'],
    imperativ: ['bewirb dich!', 'bewerbt euch!', 'bewerben Sie sich!']
  }
];

window.PRONOUN_LABELS = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];

// Banque de 48 exercices de conjugaison en contexte
window.CONJ_EXERCISES = [
  // A1 (16)
  { id: 'ce01', level: 'A1', tense: 'Präsens', sentence: 'Woher ___ du? (kommen — Präsens)', answer: 'kommst', options: ['kommst', 'kommt', 'komme', 'kommen'], explanation: 'Avec « du », la terminaison du Präsens est toujours -st : du kommst.' },
  { id: 'ce02', level: 'A1', tense: 'Präsens', sentence: 'Er ___ sehr gut Deutsch und Englisch. (sprechen — Präsens)', answer: 'spricht', options: ['spricht', 'sprecht', 'spreche', 'sprichst'], explanation: 'Verbe fort avec alternance e → i à la 3e pers. du singulier : er spricht.' },
  { id: 'ce03', level: 'A1', tense: 'Präsens', sentence: 'Wir ___ heute mit dem Zug nach Berlin. (fahren — Präsens)', answer: 'fahren', options: ['fahren', 'fährt', 'fahrt', 'fahre'], explanation: 'Avec « wir », le verbe garde sa forme infinitive en -en : wir fahren.' },
  { id: 'ce04', level: 'A1', tense: 'Präsens', sentence: 'Mein Bruder ___ gern spannende Bücher. (lesen — Präsens)', answer: 'liest', options: ['liest', 'lest', 'lese', 'liestet'], explanation: 'Verbe fort avec alternance e → ie au singulier : er liest.' },
  { id: 'ce05', level: 'A1', tense: 'Präsens', sentence: 'Ich ___ leider keine Zeit. (haben — Präsens)', answer: 'habe', options: ['habe', 'hast', 'hat', 'haben'], explanation: 'Avec « ich », la terminaison est -e : ich habe.' },
  { id: 'ce06', level: 'A1', tense: 'Präsens', sentence: 'Ihr ___ heute wirklich sehr fleißig! (sein — Präsens)', answer: 'seid', options: ['seid', 'sind', 'bist', 'ist'], explanation: 'Conjugaison irrégulière de « sein » : ihr seid.' },
  { id: 'ce07', level: 'A1', tense: 'Präsens', sentence: '___ du mir bitte einen Stift geben? (können — Präsens)', answer: 'Kannst', options: ['Kannst', 'Könnst', 'Kann', 'Könnt'], explanation: 'Verbe de modalité « können » : changement de radical ö → a au singulier : du kannst.' },
  { id: 'ce08', level: 'A1', tense: 'Präsens', sentence: 'Meine Mutter ___ im Krankenhaus. (arbeiten — Präsens)', answer: 'arbeitet', options: ['arbeitet', 'arbeitt', 'arbeitest', 'arbeiten'], explanation: 'Radical en -t : on intercale un -e- avant la terminaison -t : sie arbeitet.' },
  { id: 'ce09', level: 'A1', tense: 'Präsens', sentence: 'Was ___ du am liebsten zum Frühstück? (essen — Präsens)', answer: 'isst', options: ['isst', 'esst', 'esse', 'essen'], explanation: 'Alternance e → i à la 2e pers. sg. : du isst.' },
  { id: 'ce10', level: 'A1', tense: 'Präsens', sentence: 'Er ___ jeden Tag eine Zeitung. (nehmen — Präsens)', answer: 'nimmt', options: ['nimmt', 'nehmt', 'nimmst', 'nehme'], explanation: 'Verbe fort « nehmen » : er nimmt (avec double -mm-).' },
  { id: 'ce11', level: 'A1', tense: 'Perfekt', sentence: 'Gestern ___ wir zusammen Pizza ___. (essen — Perfekt)', answer: 'haben ... gegessen', options: ['haben ... gegessen', 'sind ... gegessen', 'haben ... geesst', 'hatten ... gegessen'], explanation: '« essen » forme son Perfekt avec « haben » + Partizip II irrégulier « gegessen ».' },
  { id: 'ce12', level: 'A1', tense: 'Perfekt', sentence: 'Am Wochenende ___ ich nach Hamburg ___. (fahren — Perfekt)', answer: 'bin ... gefahren', options: ['bin ... gefahren', 'habe ... gefahren', 'bin ... gefahrt', 'war ... gefahren'], explanation: 'Verbe de déplacement → auxiliaire « sein » + Partizip II « gefahren ».' },
  { id: 'ce13', level: 'A1', tense: 'Perfekt', sentence: 'Hast du die neuen Wörter schon ___? (lernen — Perfekt)', answer: 'gelernt', options: ['gelernt', 'gelernen', 'lernte', 'gelernte'], explanation: 'Verbe régulier : ge- + radical lern + -t → gelernt (avec auxiliaire haben).' },
  { id: 'ce14', level: 'A1', tense: 'Perfekt', sentence: 'Sie ___ gestern zu Hause ___. (bleiben — Perfekt)', answer: 'ist ... geblieben', options: ['ist ... geblieben', 'hat ... geblieben', 'ist ... gebleibt', 'war ... geblieben'], explanation: 'Exception importante : « bleiben » (rester) utilise toujours l’auxiliaire « sein » (ist geblieben).' },
  { id: 'ce15', level: 'A1', tense: 'Präteritum', sentence: 'Gestern ___ das Wetter wunderbar. (sein — Präteritum)', answer: 'war', options: ['war', 'ist', 'waren', 'wart'], explanation: 'Au passé, « sein » et « haben » s’emploient le plus souvent au Präteritum : es war.' },
  { id: 'ce16', level: 'A1', tense: 'Präteritum', sentence: 'Letzte Woche ___ wir viel Arbeit im Büro. (haben — Präteritum)', answer: 'hatten', options: ['hatten', 'haben', 'hattet', 'hatte'], explanation: 'Präteritum de « haben » avec « wir » : wir hatten.' },

  // A2 (16)
  { id: 'ce17', level: 'A2', tense: 'Präsens', sentence: 'Der Kurs ___ pünktlich um neun Uhr ___. (anfangen — Präsens)', answer: 'fängt ... an', options: ['fängt ... an', 'fangt ... an', 'anfängt', 'fängt an'], explanation: 'Verbe séparable (an-) + Umlaut a → ä à la 3e pers. sg. : fängt ... an.' },
  { id: 'ce18', level: 'A2', tense: 'Präsens', sentence: 'Wann ___ du morgens normalerweise ___? (aufstehen — Präsens)', answer: 'stehst ... auf', options: ['stehst ... auf', 'aufstehst', 'steht ... auf', 'stehen ... auf'], explanation: 'Verbe séparable : le radical conjugué « stehst » est en position 2, « auf » va à la fin.' },
  { id: 'ce19', level: 'A2', tense: 'Präsens', sentence: 'Ich ___ mich sehr auf die Ferien. (sich freuen — Präsens)', answer: 'freue mich', options: ['freue mich', 'freue sich', 'freust dich', 'freue mir'], explanation: 'Verbe réfléchi à l’Accusatif avec « ich » : ich freue mich.' },
  { id: 'ce20', level: 'A2', tense: 'Präsens', sentence: '___ du, wann der nächste Bus fährt? (wissen — Präsens)', answer: 'Weißt', options: ['Weißt', 'Wisst', 'Weiß', 'Wissest'], explanation: 'Verbe mixte « wissen » : du weißt (comme un verbe modal au singulier).' },
  { id: 'ce21', level: 'A2', tense: 'Präsens', sentence: 'Können Sie mir bitte ___? (helfen — Präsens)', answer: 'helfen', options: ['helfen', 'hilft', 'helfst', 'geholfen'], explanation: 'Après un verbe de modalité (Können), le second verbe reste à l’infinitif en fin de phrase.' },
  { id: 'ce22', level: 'A2', tense: 'Perfekt', sentence: 'Ich ___ dich gestern dreimal ___. (anrufen — Perfekt)', answer: 'habe ... angerufen', options: ['habe ... angerufen', 'bin ... angerufen', 'habe ... geanruft', 'habe ... anrufen'], explanation: 'Verbe séparable : le -ge- se place entre le préfixe et le radical → angerufen.' },
  { id: 'ce23', level: 'A2', tense: 'Perfekt', sentence: 'Wann ___ ihr heute Morgen ___? (aufstehen — Perfekt)', answer: 'seid ... aufgestanden', options: ['seid ... aufgestanden', 'habt ... aufgestanden', 'seid ... aufgesteht', 'wart ... aufgestanden'], explanation: 'Changement d’état/posture → auxiliaire « sein » (ihr seid) + aufgestanden.' },
  { id: 'ce24', level: 'A2', tense: 'Perfekt', sentence: 'Wir ___ den Film leider nicht ___. (verstehen — Perfekt)', answer: 'haben ... verstanden', options: ['haben ... verstanden', 'haben ... geverstanden', 'sind ... verstanden', 'haben ... versteht'], explanation: 'Préfixe inséparable ver- : jamais de ge- au Partizip II → verstanden.' },
  { id: 'ce25', level: 'A2', tense: 'Perfekt', sentence: 'Er ___ mir dieses Restaurant ___. (empfehlen — Perfekt)', answer: 'hat ... empfohlen', options: ['hat ... empfohlen', 'hat ... geempfohlen', 'ist ... empfohlen', 'hat ... empfehlt'], explanation: 'Préfixe inséparable emp- : Partizip II fort sans ge- → empfohlen.' },
  { id: 'ce26', level: 'A2', tense: 'Perfekt', sentence: 'Meine Schwester ___ sich sehr für Kunst ___. (sich interessieren — Perfekt)', answer: 'hat ... interessiert', options: ['hat ... interessiert', 'hat ... geinteressiert', 'ist ... interessiert', 'hat ... interessierte'], explanation: 'Les verbes en -ieren ne prennent jamais ge- au Partizip II → interessiert.' },
  { id: 'ce27', level: 'A2', tense: 'Präteritum', sentence: 'Als Kind ___ ich nicht allein fliegen. (dürfen — Präteritum)', answer: 'durfte', options: ['durfte', 'dürfte', 'darf', 'gedurft'], explanation: 'Les modaux perdent leur Umlaut au Präteritum : ich durfte.' },
  { id: 'ce28', level: 'A2', tense: 'Präteritum', sentence: 'Wir ___ gestern leider sehr lange arbeiten. (müssen — Präteritum)', answer: 'mussten', options: ['mussten', 'müssten', 'müssen', 'gemusst'], explanation: 'Präteritum de « müssen » (sans Umlaut) : wir mussten.' },
  { id: 'ce29', level: 'A2', tense: 'Präteritum', sentence: 'Sie ___ früher in einer kleinen Stadt. (wohnen — Präteritum)', answer: 'wohnte', options: ['wohnte', 'wohnt', 'gewohnt', 'wohnten'], explanation: 'Präteritum régulier avec « sie (sg.) » : radical wohn + -te → wohnte.' },
  { id: 'ce30', level: 'A2', tense: 'Konjunktiv II', sentence: '___ Sie mir bitte das Salz geben? (können — Konjunktiv II)', answer: 'Könnten', options: ['Könnten', 'Konnten', 'Können', 'Könntet'], explanation: 'Demande polie avec « Sie » au Konjunktiv II : Könnten Sie...?' },
  { id: 'ce31', level: 'A2', tense: 'Konjunktiv II', sentence: 'Ich ___ gern noch einen Kaffee. (möchten / mögen — Konjunktiv II)', answer: 'hätte', options: ['hätte', 'hatte', 'habe', 'wäre'], explanation: '« Ich hätte gern... » (J’aimerais avoir...) est la formule standard de politesse au restaurant.' },
  { id: 'ce32', level: 'A2', tense: 'Konjunktiv II', sentence: 'Du ___ mehr Wasser trinken. (sollen — Konjunktiv II)', answer: 'solltest', options: ['solltest', 'sollst', 'solltet', 'sollte'], explanation: 'Conseil poli : « Du solltest... » (Tu devrais...).' },

  // B1.1 (16)
  { id: 'ce33', level: 'B1.1', tense: 'Präsens', sentence: 'Nächste Woche ___ ich an einem Seminar ___. (teilnehmen — Präsens)', answer: 'nehme ... teil', options: ['nehme ... teil', 'teilnehme', 'nimmt ... teil', 'nehme teil'], explanation: 'Verbe séparable « teilnehmen » : ich nehme ... teil.' },
  { id: 'ce34', level: 'B1.1', tense: 'Präsens', sentence: 'Er ___ uns eine sehr gute Lösung ___. (vorschlagen — Präsens)', answer: 'schlägt ... vor', options: ['schlägt ... vor', 'schlagt ... vor', 'vorschlägt', 'schlägt vor'], explanation: 'Verbe séparable (vor-) + Umlaut a → ä : er schlägt ... vor.' },
  { id: 'ce35', level: 'B1.1', tense: 'Präsens', sentence: 'Sie ___ sich um eine Stelle als Ingenieurin. (sich bewerben — Präsens)', answer: 'bewirbt sich', options: ['bewirbt sich', 'bewerbt sich', 'bewirbt mich', 'bewirb sich'], explanation: 'Alternance e → i à la 3e pers. sg. + pronom réfléchi « sich » : sie bewirbt sich.' },
  { id: 'ce36', level: 'B1.1', tense: 'Präsens', sentence: 'Der Arzt ___ mir, mehr Sport zu treiben. (empfehlen — Präsens)', answer: 'empfiehlt', options: ['empfiehlt', 'empfehlt', 'empfiehltet', 'empfehle'], explanation: 'Alternance e → ie à la 3e pers. sg. : der Arzt empfiehlt.' },
  { id: 'ce37', level: 'B1.1', tense: 'Perfekt', sentence: 'Ich ___ mich gut an den Termin ___. (sich erinnern — Perfekt)', answer: 'habe ... erinnert', options: ['habe ... erinnert', 'bin ... erinnert', 'habe ... geerinnert', 'habe ... erinnerte'], explanation: 'Verbe réfléchi (toujours avec « haben ») + préfixe inséparable er- → habe mich erinnert.' },
  { id: 'ce38', level: 'B1.1', tense: 'Perfekt', sentence: 'Wir ___ uns für das bessere Angebot ___. (sich entscheiden — Perfekt)', answer: 'haben ... entschieden', options: ['haben ... entschieden', 'sind ... entschieden', 'haben ... geentschieden', 'haben ... entscheidet'], explanation: 'Verbe réfléchi (aux. haben) + préfixe inséparable ent- → entschieden.' },
  { id: 'ce39', level: 'B1.1', tense: 'Perfekt', sentence: 'Er ___ eine tolle Idee ___. (vorschlagen — Perfekt)', answer: 'hat ... vorgeschlagen', options: ['hat ... vorgeschlagen', 'hat ... gevorschlagt', 'ist ... vorgeschlagen', 'hat ... vorgeschlagt'], explanation: 'Séparable (vor-) + -ge- + fort (schlagen → geschlagen) → vorgeschlagen.' },
  { id: 'ce40', level: 'B1.1', tense: 'Perfekt', sentence: 'Sie ___ sich um die Stelle ___. (sich bewerben — Perfekt)', answer: 'hat ... beworben', options: ['hat ... beworben', 'ist ... beworben', 'hat ... gebeworben', 'hat ... bewerbt'], explanation: 'Auxiliaire « haben » + Partizip II fort sans ge- (préfixe be-) → beworben.' },
  { id: 'ce41', level: 'B1.1', tense: 'Präteritum', sentence: 'Damals ___ viele Menschen noch kein Internet. (haben — Präteritum)', answer: 'hatten', options: ['hatten', 'hätten', 'haben', 'hatte'], explanation: '3e personne du pluriel (viele Menschen = sie) au Präteritum : hatten.' },
  { id: 'ce42', level: 'B1.1', tense: 'Präteritum', sentence: 'Der Film ___ um 20 Uhr und dauerte zwei Stunden. (beginnen — Präteritum)', answer: 'begann', options: ['begann', 'begonnte', 'beginnte', 'begonnen'], explanation: 'Verbe fort « beginnen » au Präteritum : begann (sans -te).' },
  { id: 'ce43', level: 'B1.1', tense: 'Präteritum', sentence: 'Er ___ sofort, dass etwas nicht stimmte. (wissen — Präteritum)', answer: 'wusste', options: ['wusste', 'wüsste', 'weiß', 'gewusst'], explanation: 'Präteritum de « wissen » (sans Umlaut) : er wusste.' },
  { id: 'ce44', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Wenn ich mehr Zeit ___, würde ich öfter reisen. (haben — Konjunktiv II)', answer: 'hätte', options: ['hätte', 'hatte', 'habe', 'würde haben'], explanation: 'Hypothèse irréelle au présent avec « haben » : Wenn ich Zeit hätte...' },
  { id: 'ce45', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'An deiner Stelle ___ ich die Bewerbung sofort abschicken. (werden — Konjunktiv II)', answer: 'würde', options: ['würde', 'wurde', 'werde', 'wäre'], explanation: 'Forme périphrastique du Konjunktiv II : « würde + Infinitiv » pour donner un conseil.' },
  { id: 'ce46', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Wenn wir in Berlin ___, könnten wir uns jeden Tag treffen. (sein — Konjunktiv II)', answer: 'wären', options: ['wären', 'waren', 'sind', 'würden sein'], explanation: 'Hypothèse irréelle avec « sein » à la 1re pers. du pluriel : wir wären.' },
  { id: 'ce47', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Ich ___ dir gern helfen, aber ich muss arbeiten. (wollen / würde — Konjunktiv II)', answer: 'würde', options: ['würde', 'wurde', 'werde', 'will'], explanation: '« Ich würde dir gern helfen » (Je t’aiderais volontiers).' },
  { id: 'ce48', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Er tut so, als ob er alles ___. (wissen — Konjunktiv II)', answer: 'wüsste', options: ['wüsste', 'wusste', 'weiß', 'wisse'], explanation: 'Konjunktiv II de « wissen » (avec Umlaut) : er wüsste.' },
  { id: 'ce49', level: 'B1.1', tense: 'Konjunktiv II', sentence: '___ Sie bitte das Fenster schließen? (können — Konjunktiv II)', answer: 'Könnten', options: ['Könnten', 'Konnten', 'Können', 'Kennen'], explanation: 'Demande polie avec « können » au Konjunktiv II (Umlaut sur ö) : Könnten Sie... ?' },
  { id: 'ce50', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Ich ___ gern ein Glas Wasser. (haben — Konjunktiv II)', answer: 'hätte', options: ['hätte', 'hatte', 'habe', 'wäre'], explanation: 'Souhait poli avec « haben » : ich hätte gern... (j’aimerais avoir...).' },
  { id: 'ce51', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Du ___ wirklich weniger Kaffee trinken. (sollen — Konjunktiv II)', answer: 'solltest', options: ['solltest', 'sölltest', 'sollst', 'wirst'], explanation: 'Pour donner un conseil, « sollen » ne prend PAS d’Umlaut au Konjunktiv II : du solltest.' },
  { id: 'ce52', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Wenn ich reich ___, ___ ich um die Welt reisen. (sein / werden — 1re pers. sg.)', answer: 'wäre, würde', options: ['wäre, würde', 'war, wurde', 'bin, werde', 'wäre, werde'], explanation: 'Hypothèse irréelle : « wäre » dans la subordonnée avec « wenn » et « würde + Infinitiv » dans la principale.' },
  { id: 'ce53', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Wenn es nicht regnen ___, gingen wir spazieren. (werden — Konjunktiv II)', answer: 'würde', options: ['würde', 'wurde', 'werde', 'wäre'], explanation: 'Avec les verbes réguliers comme « regnen », on utilise la forme « würde + Infinitiv » : wenn es nicht regnen würde.' },
  { id: 'ce54', level: 'B1.1', tense: 'Konjunktiv II', sentence: 'Ich wünschte, ich ___ jetzt am Meer. (sein — Konjunktiv II)', answer: 'wäre', options: ['wäre', 'war', 'bin', 'hätte'], explanation: 'Souhait irréel après « Ich wünschte, ... » : ich wäre (j’aimerais être...).' }
];

