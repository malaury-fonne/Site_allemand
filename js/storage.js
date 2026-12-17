(function () {
  'use strict';

  const VOCAB_DATA = [
    ...(window.VOCAB_BASE || []),
    ...(window.VOCAB_NETZWERK || [])
  ];
  const VERB_TABLES = window.VERB_TABLES || [];
  const PRONOUN_LABELS = window.PRONOUN_LABELS || ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];
  const CONJ_EXERCISES = window.CONJ_EXERCISES || [];
  const GRAMMAR_SHEETS = window.GRAMMAR_SHEETS || [];
  const GRAM_EXERCISES = window.GRAM_EXERCISES || [];

/* ----------------------------------------------------------------------
         2. ÉTAT & SAUVEGARDE HORS LIGNE (localStorage)
         ---------------------------------------------------------------------- */
      const STORAGE_KEY = 'deutschflow_a1_b1_v1';

      function defaultState() {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return {
          theme: prefersDark ? 'dark' : 'light',
          srs: {},
          customWords: [],
          streak: { count: 0, lastDate: null },
          conjStats: { correct: 0, total: 0 },
          gramStats: { correct: 0, total: 0 }
        };
      }

      let state = defaultState();
      let activeTab = 'home';

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            state = Object.assign(defaultState(), parsed);
            if (!state.srs || typeof state.srs !== 'object') state.srs = {};
            if (!Array.isArray(state.customWords)) state.customWords = [];
            if (!state.streak || typeof state.streak !== 'object') state.streak = { count: 0, lastDate: null };
            if (!state.conjStats || typeof state.conjStats !== 'object') state.conjStats = { correct: 0, total: 0 };
            if (!state.gramStats || typeof state.gramStats !== 'object') state.gramStats = { correct: 0, total: 0 };
          }
        } catch (err) {
          state = defaultState();
        }
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
          // Ignore quota errors in restricted mode
        }
      }

      function applyTheme() {
        const isDark = state.theme === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        const icon = document.getElementById('themeIcon');
        if (icon) {
          icon.innerHTML = isDark
            ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
            : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
        }
      }

      document.getElementById('themeToggle').addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme();
        saveState();
      });

      /* ----------------------------------------------------------------------
         3. UTILITAIRES GÉNÉRAUX, DATES, SRS & MODALES
         ---------------------------------------------------------------------- */
      function getTodayStr() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
      }

      function addDays(days) {
        const d = new Date();
        d.setDate(d.getDate() + days);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
      }

      function recordActivity() {
        const today = getTodayStr();
        const yesterday = addDays(-1);
        if (state.streak.lastDate === today) return;
        if (state.streak.lastDate === yesterday) {
          state.streak.count = (state.streak.count || 0) + 1;
        } else {
          state.streak.count = 1;
        }
        state.streak.lastDate = today;
      }

      function isDue(wordId) {
        const entry = state.srs[wordId];
        if (!entry || !entry.nextReview) return true;
        return entry.nextReview <= getTodayStr();
      }

      function getWordStatus(wordId) {
        const entry = state.srs[wordId];
        if (!entry || entry.reps === 0) return 'new';
        if (entry.interval >= 7) return 'mastered';
        return 'learning';
      }

      function getAllWords() {
        return [...state.customWords, ...VOCAB_DATA];
      }

      function filterWordsByLevel(list, lvl) {
        if (lvl === 'ALL') return list;
        if (lvl === 'CUSTOM') return list.filter(w => Boolean(w.isCustom));
        if (lvl === 'UPTO_A2') return list.filter(w => w.level === 'A1' || w.level === 'A2');
        return list.filter(w => w.level === lvl);
      }

      function shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      }

      function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function formatGermanWord(word, colored = false) {
        if (word.type === 'nom' && word.article) {
          if (colored) {
            return `<span class="text-${escapeHtml(word.article)}">${escapeHtml(word.article)}</span> ${escapeHtml(word.german)}`;
          }
          return `${escapeHtml(word.article)} ${escapeHtml(word.german)}`;
        }
        return escapeHtml(word.german);
      }

      function formatGrammarInfo(word) {
        if (!word || !word.grammarInfo) return '';
        const info = word.grammarInfo.trim();
        if (!info) return '';
        if (word.type === 'nom') {
          const low = info.toLowerCase();
          if (low.startsWith('pluriel')) return info;
          if (low === 'singulier') return 'Singulier (pas de pluriel)';
          if (low.startsWith('singulier')) return `${info.charAt(0).toUpperCase() + info.slice(1)} (pas de pluriel)`;
          return `Pluriel : ${info}`;
        }
        return info;
      }

      function showToast(message) {
        const container = document.getElementById('toastContainer');
        const el = document.createElement('div');
        el.className = 'toast';
        el.textContent = message;
        container.appendChild(el);
        setTimeout(() => {
          el.remove();
        }, 2600);
      }

      let confirmCallback = null;
      function openConfirm(title, message, onConfirm) {
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmMessage').textContent = message;
        confirmCallback = onConfirm;
        document.getElementById('confirmModal').classList.add('open');
      }

      document.getElementById('btnConfirmNo').addEventListener('click', () => {
        confirmCallback = null;
        document.getElementById('confirmModal').classList.remove('open');
      });

      document.getElementById('btnConfirmYes').addEventListener('click', () => {
        document.getElementById('confirmModal').classList.remove('open');
        if (typeof confirmCallback === 'function') {
          const fn = confirmCallback;
          confirmCallback = null;
          fn();
        }
      });

      /* ----------------------------------------------------------------------
         4. NAVIGATION ENTRE ONGLETS & THÈMES
         ---------------------------------------------------------------------- */
      function populateCategorySelects() {
        const all = getAllWords();
        const categories = Array.from(new Set(all.map(w => w.category))).sort((a, b) => a.localeCompare(b, 'fr'));
        const optsHtml = '<option value="ALL">Thème : Tous</option>' +
          categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');

        ['fcCategory', 'lexCategory'].forEach(id => {
          const sel = document.getElementById(id);
          if (!sel) return;
          const prev = sel.value;
          sel.innerHTML = optsHtml;
          if (categories.includes(prev)) sel.value = prev;
        });
      }

      function switchTab(tabName) {
        activeTab = tabName;
        document.querySelectorAll('.nav-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        document.querySelectorAll('.view').forEach(v => {
          v.classList.toggle('active', v.id === `view-${tabName}`);
        });

        if (tabName === 'home') renderDashboard();
        else if (tabName === 'flashcards') initFlashcards(false);
        else if (tabName === 'quiz') initQuiz();
        else if (tabName === 'write') initWrite();
        else if (tabName === 'conjugation') initConjugationTab();
        else if (tabName === 'grammar') initGrammarTab();
        else if (tabName === 'lexicon') renderLexicon();
      }

      document.querySelectorAll('.nav-btn[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      document.getElementById('btnHomeGoConj').addEventListener('click', () => {
        switchTab('conjugation');
        setConjSubTab('train');
      });

      document.getElementById('btnHomeGoGram').addEventListener('click', () => {
        switchTab('grammar');
        setGramSubTab('train');
      });

      document.getElementById('btnQuickStart').addEventListener('click', () => {
        const lvl = document.getElementById('quickLevel').value;
        const mode = document.getElementById('quickMode').value;

        if (mode === 'flashcards_learn' || mode === 'flashcards_eval') {
          document.getElementById('fcLevel').value = lvl;
          switchTab('flashcards');
          setFcSubMode(mode === 'flashcards_learn' ? 'learn' : 'eval');
        } else if (mode === 'quiz') {
          document.getElementById('quizLevel').value = lvl;
          switchTab('quiz');
        } else if (mode === 'write') {
          document.getElementById('writeLevel').value = lvl;
          switchTab('write');
        }
      });

      /* ----------------------------------------------------------------------
         5. TABLEAU DE BORD (ACCUEIL)
         ---------------------------------------------------------------------- */
      function renderDashboard() {
        const all = getAllWords();
        const total = all.length;
        const mastered = all.filter(w => getWordStatus(w.id) === 'mastered').length;
        const due = all.filter(w => isDue(w.id)).length;

        document.getElementById('statMastered').textContent = mastered;
        document.getElementById('statTotalWords').textContent = `sur ${total} mots`;
        document.getElementById('statDue').textContent = due;

        const cTot = state.conjStats.total || 0;
        const cOk = state.conjStats.correct || 0;
        const cPct = cTot > 0 ? Math.round((cOk / cTot) * 100) : 0;
        document.getElementById('statConjScore').textContent = `${cPct} %`;
        document.getElementById('statConjSub').textContent = `${cOk} / ${cTot} exercices réussis`;

        const gTot = state.gramStats.total || 0;
        const gOk = state.gramStats.correct || 0;
        const gPct = gTot > 0 ? Math.round((gOk / gTot) * 100) : 0;
        document.getElementById('statGramScore').textContent = `${gPct} %`;
        document.getElementById('statGramSub').textContent = `${gOk} / ${gTot} exercices réussis`;

        const sCount = state.streak.count || 0;
        document.getElementById('statStreakBadge').textContent = `Série : ${sCount} jour${sCount > 1 ? 's' : ''}`;
        const customLen = state.customWords.length;
        document.getElementById('statCustomBadge').textContent = `${customLen} mot${customLen > 1 ? 's' : ''} personnel${customLen > 1 ? 's' : ''}`;

        const levels = [
          { code: 'A1', label: 'A1 — Débutant' },
          { code: 'A2', label: 'A2 — Élémentaire' },
          { code: 'B1.1', label: 'B1.1 — Intermédiaire' },
          { code: 'B1-Netzwerk', label: 'B1 — Netzwerk' }
        ];

        const barsHost = document.getElementById('levelProgressBars');
        barsHost.innerHTML = levels.map(lv => {
          const subset = all.filter(w => w.level === lv.code);
          const mCount = subset.filter(w => getWordStatus(w.id) === 'mastered').length;
          const lCount = subset.filter(w => getWordStatus(w.id) === 'learning').length;
          const pct = subset.length > 0 ? Math.round(((mCount + lCount * 0.5) / subset.length) * 100) : 0;
          return `
            <div class="progress-row">
              <div class="progress-head">
                <span>${escapeHtml(lv.label)}</span>
                <span style="color:var(--text-muted);">${mCount} maîtrisés · ${lCount} en cours / ${subset.length}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }

      /* ----------------------------------------------------------------------
         6. FLASHCARDS (MODE 1 : APPRENDRE / MODE 2 : S'ÉVALUER)
         ---------------------------------------------------------------------- */
      let fcSubMode = 'learn'; // 'learn' | 'eval'
      let fcQueue = [];
      let fcIndex = 0;
      let fcFlipped = false;
      let fcEvalChecked = false;
      let fcEvalResult = null; // { status: 'ok'|'warn'|'err', title: string, detail: string, userAnswer: string, recRate: number }

      function setFcSubMode(mode) {
        fcSubMode = mode;
        document.querySelectorAll('[data-fcsub]').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.fcsub === mode);
        });
        document.getElementById('fcEvalPool').classList.toggle('hidden', mode !== 'eval');
        document.getElementById('fcSubtitle').textContent = mode === 'learn'
          ? 'Retourne la carte autant de fois que tu veux (clic, bouton ou Espace) et navigue avec ← / →.'
          : 'Saisis la traduction avant de retourner la carte, puis note ta mémorisation (SRS).';
        initFlashcards(false);
      }

      document.querySelectorAll('[data-fcsub]').forEach(btn => {
        btn.addEventListener('click', () => setFcSubMode(btn.dataset.fcsub));
      });

      function initFlashcards(doShuffle = false) {
        const lvl = document.getElementById('fcLevel').value;
        const cat = document.getElementById('fcCategory').value;
        const poolMode = document.getElementById('fcEvalPool').value;

        let list = filterWordsByLevel(getAllWords(), lvl);
        if (cat !== 'ALL') list = list.filter(w => w.category === cat);
        if (fcSubMode === 'eval' && poolMode === 'DUE') {
          list = list.filter(w => isDue(w.id));
        }

        fcQueue = doShuffle || fcSubMode === 'eval' ? shuffle(list) : [...list];
        fcIndex = 0;
        fcFlipped = false;
        fcEvalChecked = false;
        fcEvalResult = null;
        renderFlashcard();
      }

      function stripFrenchArticle(str) {
        return str
          .replace(/^(le|la|les|un|une|des)\s+/i, '')
          .replace(/^l['’]\s*/i, '')
          .trim();
      }

      function evaluateFlashcardTranslation(word, rawInput, dir) {
        const userTrim = rawInput.trim();
        if (!userTrim) {
          return {
            status: 'err',
            title: '✗ Aucune réponse saisie',
            detail: 'Regarde bien la réponse au verso et retente plus tard.',
            userAnswer: '(vide)',
            recRate: 0
          };
        }

        if (dir === 'DE_FR') {
          // Tolère majuscules, articles français optionnels et variantes séparées par "/" ou ","
          const variants = word.french
            .split(/[\/,]/)
            .map(v => v.trim())
            .filter(Boolean);

          const userLow = userTrim.toLowerCase();
          const userNoArt = stripFrenchArticle(userLow);

          for (const v of variants) {
            const vLow = v.toLowerCase();
            const vNoArt = stripFrenchArticle(vLow);
            if (userLow === vLow || (userNoArt.length > 0 && userNoArt === vNoArt)) {
              return {
                status: 'ok',
                title: '✓ Bonne traduction !',
                detail: `Ta réponse : « ${userTrim} »`,
                userAnswer: userTrim,
                recRate: 2
              };
            }
          }

          return {
            status: 'err',
            title: '✗ Traduction incorrecte',
            detail: `Ta réponse : « ${userTrim} »`,
            userAnswer: userTrim,
            recRate: 0
          };
        } else {
          // Sens FR -> DE
          const isNounWithArt = word.type === 'nom' && Boolean(word.article);
          const expectedFull = isNounWithArt ? `${word.article} ${word.german}` : word.german;

          if (userTrim === expectedFull) {
            return {
              status: 'ok',
              title: '✓ Parfait !',
              detail: `Ta réponse : « ${userTrim} »`,
              userAnswer: userTrim,
              recRate: 3
            };
          }

          if (userTrim.toLowerCase() === expectedFull.toLowerCase()) {
            return {
              status: 'warn',
              title: '⚠ Presque ! Attention à la majuscule sur les noms allemands.',
              detail: `Ta réponse : « ${userTrim} »`,
              userAnswer: userTrim,
              recRate: 2
            };
          }

          if (stripUmlauts(userTrim.toLowerCase()) === stripUmlauts(expectedFull.toLowerCase())) {
            return {
              status: 'warn',
              title: '⚠ Presque ! Attention aux Umlaute (ä, ö, ü) ou au ß.',
              detail: `Ta réponse : « ${userTrim} »`,
              userAnswer: userTrim,
              recRate: 2
            };
          }

          if (isNounWithArt) {
            const parts = userTrim.split(/\s+/);
            const knownArts = ['der', 'die', 'das', 'ein', 'eine'];
            const firstLow = parts[0].toLowerCase();

            if (parts.length === 1 && parts[0].toLowerCase() === word.german.toLowerCase()) {
              return {
                status: 'warn',
                title: `⚠ Mot juste, mais l'article « ${word.article} » est manquant !`,
                detail: `Ta réponse : « ${userTrim} » (attendu : ${expectedFull})`,
                userAnswer: userTrim,
                recRate: 1
              };
            }

            if (parts.length > 1 && knownArts.includes(firstLow)) {
              const userNoun = parts.slice(1).join(' ');
              if (stripUmlauts(userNoun.toLowerCase()) === stripUmlauts(word.german.toLowerCase()) && firstLow !== word.article) {
                return {
                  status: 'warn',
                  title: `⚠ Le nom est juste, mais l'article est « ${word.article} » (pas « ${parts[0]} ») !`,
                  detail: `Ta réponse : « ${userTrim} »`,
                  userAnswer: userTrim,
                  recRate: 1
                };
              }
            }
          }

          return {
            status: 'err',
            title: '✗ Réponse incorrecte',
            detail: `Ta réponse : « ${userTrim} »`,
            userAnswer: userTrim,
            recRate: 0
          };
        }
      }

      function renderFlashcard() {
        const host = document.getElementById('fcStageHost');
        const learnControls = document.getElementById('fcLearnControls');
        const evalInputArea = document.getElementById('fcEvalInputArea');
        const actions = document.getElementById('fcActions');
        const counter = document.getElementById('fcCounter');

        learnControls.classList.add('hidden');
        evalInputArea.classList.add('hidden');
        actions.classList.add('hidden');

        if (fcQueue.length === 0 || fcIndex >= fcQueue.length) {
          counter.textContent = fcQueue.length === 0 ? '0 / 0' : 'Terminé';
          host.innerHTML = `
            <div class="card" style="text-align:center; padding:2.25rem 1.5rem;">
              <div style="font-size:2.3rem; margin-bottom:0.5rem;">✓</div>
              <div style="font-size:1.35rem; font-weight:800;">
                ${fcQueue.length === 0 ? 'Aucun mot dans cette sélection' : 'Session terminée !'}
              </div>
              <p style="color:var(--text-muted); margin-top:0.45rem;">
                ${fcSubMode === 'eval' && document.getElementById('fcEvalPool').value === 'DUE'
                  ? 'Tous les mots dus de ce filtre ont été révisés. Tu peux passer le paquet sur « Tous les mots du filtre » ou basculer en mode Apprendre.'
                  : 'Change de niveau/thème ou relance le paquet pour continuer.'}
              </p>
              <div class="flex-gap" style="justify-content:center; margin-top:1.1rem;">
                <button type="button" class="btn btn-primary" id="btnFcEmptyReload">Recharger tout le paquet</button>
              </div>
            </div>
          `;
          document.getElementById('btnFcEmptyReload').addEventListener('click', () => {
            if (fcSubMode === 'eval') document.getElementById('fcEvalPool').value = 'ALL';
            initFlashcards(true);
          });
          return;
        }

        const word = fcQueue[fcIndex];
        const dir = document.getElementById('fcDir').value;
        counter.textContent = `${fcIndex + 1} / ${fcQueue.length}`;

        const topBadges = `
          <div class="fc-top">
            <div class="flex-gap">
              <span class="badge badge-level">${escapeHtml(word.level)}</span>
              <span class="badge badge-level">${escapeHtml(word.category)}</span>
            </div>
            <span class="badge badge-level">${escapeHtml(word.type)}</span>
          </div>
        `;

        const formattedGrammar = formatGrammarInfo(word);
        const frontMain = dir === 'DE_FR'
          ? `<div class="fc-word">${formatGermanWord(word, true)}</div>
             ${formattedGrammar ? `<div class="fc-grammar">${escapeHtml(formattedGrammar)}</div>` : ''}`
          : `<div class="fc-word">${escapeHtml(word.french)}</div>`;

        let diagHtml = '';
        if (fcSubMode === 'eval' && fcEvalChecked && fcEvalResult) {
          const fbCls = fcEvalResult.status === 'ok' ? 'fb-ok' : (fcEvalResult.status === 'warn' ? 'fb-warn' : 'fb-err');
          diagHtml = `
            <div class="feedback-box ${fbCls}" style="text-align:left; margin-top:0.85rem; padding:0.75rem 0.95rem;">
              <div style="font-weight:800; font-size:0.95rem;">${escapeHtml(fcEvalResult.title)}</div>
              <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.15rem;">${escapeHtml(fcEvalResult.detail)}</div>
            </div>
          `;
        }

        const isLearn = fcSubMode === 'learn';
        const isFlippedNow = isLearn ? fcFlipped : fcEvalChecked;

        host.innerHTML = `
          <div class="fc-scene">
            <div class="fc-flipper ${isFlippedNow ? 'is-flipped' : ''}" id="fcFlipper">
              <!-- RECTO -->
              <div class="fc-face fc-front ${isLearn ? 'is-clickable' : ''}">
                ${topBadges}
                <div class="fc-center">${frontMain}</div>
                <div class="fc-hint">
                  ${isLearn
                    ? 'Clique sur la carte ou appuie sur Espace pour retourner'
                    : 'Saisis ta traduction ci-dessous pour débloquer le verso'}
                </div>
              </div>

              <!-- VERSO -->
              <div class="fc-face fc-back ${isLearn ? 'is-clickable' : ''}">
                ${topBadges}
                <div class="fc-center">
                  <div class="fc-word">${formatGermanWord(word, true)}</div>
                  ${formattedGrammar ? `<div class="fc-grammar">${escapeHtml(formattedGrammar)}</div>` : ''}
                  <div class="fc-translation">${escapeHtml(word.french)}</div>
                  ${diagHtml}
                  ${word.exampleDe ? `
                    <div class="fc-example">
                      <div class="fc-example-de">${escapeHtml(word.exampleDe)}</div>
                      <div class="fc-example-fr">${escapeHtml(word.exampleFr || '')}</div>
                    </div>
                  ` : ''}
                </div>
                <div class="fc-hint">
                  ${isLearn
                    ? 'Clique à nouveau pour revenir au recto · Utilise ← / → pour naviguer'
                    : 'Évalue ta mémorisation ci-dessous (touches 1 à 4)'}
                </div>
              </div>
            </div>
          </div>
        `;

        if (isLearn) {
          learnControls.classList.remove('hidden');
          document.getElementById('btnFcPrev').disabled = fcIndex === 0;
          const flipper = document.getElementById('fcFlipper');
          flipper.addEventListener('click', flipFlashcard);
        } else {
          // Mode 2 : S'évaluer
          if (!fcEvalChecked) {
            evalInputArea.classList.remove('hidden');
            const isFrToDe = dir === 'FR_DE';
            const needsArt = isFrToDe && word.type === 'nom' && Boolean(word.article);
            evalInputArea.innerHTML = `
              <form id="fcEvalForm">
                <label for="fcEvalInput" style="display:block; font-size:0.86rem; font-weight:700; color:var(--text-muted); margin-bottom:0.4rem;">
                  ${isFrToDe
                    ? (needsArt ? 'Traduction allemande (avec article der/die/das + majuscule) :' : 'Traduction allemande :')
                    : 'Traduction française :'}
                </label>
                <input type="text" id="fcEvalInput" class="form-control" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
                  placeholder="${isFrToDe ? (needsArt ? 'ex: der Tisch' : 'Écris le mot en allemand...') : 'Écris la traduction en français...'}">
                ${isFrToDe ? `
                  <div class="umlaut-bar">
                    ${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch => `<button type="button" class="umlaut-key" data-ch="${ch}">${ch}</button>`).join('')}
                  </div>
                ` : '<div style="height:0.65rem;"></div>'}
                <button type="submit" class="btn btn-primary" style="width:100%;">Vérifier (Entrée)</button>
              </form>
            `;

            const inp = document.getElementById('fcEvalInput');
            inp.focus();
            evalInputArea.querySelectorAll('.umlaut-key').forEach(btn => {
              btn.addEventListener('click', () => {
                const s = inp.selectionStart || inp.value.length;
                const e = inp.selectionEnd || inp.value.length;
                inp.value = inp.value.slice(0, s) + btn.dataset.ch + inp.value.slice(e);
                inp.focus();
                inp.setSelectionRange(s + 1, s + 1);
              });
            });

            document.getElementById('fcEvalForm').addEventListener('submit', (e) => {
              e.preventDefault();
              if (fcEvalChecked) return;
              fcEvalResult = evaluateFlashcardTranslation(word, inp.value, dir);
              fcEvalChecked = true;
              fcFlipped = true;
              renderFlashcard();
            });
          } else {
            actions.classList.remove('hidden');
            const s = state.srs[word.id] || { interval: 0, reps: 0 };
            const goodDays = s.interval >= 3 ? Math.round(s.interval * 2) : 3;
            const easyDays = s.interval >= 7 ? Math.round(s.interval * 2.5) : 7;
            document.getElementById('lblGood').textContent = `+${goodDays} j (3)`;
            document.getElementById('lblEasy').textContent = `+${easyDays} j (4)`;

            document.querySelectorAll('.srs-btn').forEach(btn => {
              const r = Number(btn.dataset.rate);
              btn.classList.toggle('srs-recommended', fcEvalResult && fcEvalResult.recRate === r);
            });
          }
        }
      }

      function flipFlashcard() {
        if (fcSubMode !== 'learn') return;
        if (fcQueue.length === 0 || fcIndex >= fcQueue.length) return;
        fcFlipped = !fcFlipped;
        const flipper = document.getElementById('fcFlipper');
        if (flipper) {
          flipper.classList.toggle('is-flipped', fcFlipped);
        } else {
          renderFlashcard();
        }
      }

      function prevLearnFlashcard() {
        if (fcSubMode !== 'learn' || fcIndex <= 0) return;
        fcIndex--;
        fcFlipped = false;
        renderFlashcard();
      }

      function nextLearnFlashcard() {
        if (fcSubMode !== 'learn' || fcIndex >= fcQueue.length) return;
        fcIndex++;
        fcFlipped = false;
        renderFlashcard();
      }

      function rateFlashcard(rating) {
        if (fcSubMode !== 'eval' || !fcEvalChecked || fcIndex >= fcQueue.length) return;
        const word = fcQueue[fcIndex];
        const prev = state.srs[word.id] || { interval: 0, reps: 0 };
        let newInterval = 1;

        if (rating === 0) {
          state.srs[word.id] = { interval: 0, reps: 0, nextReview: getTodayStr() };
          fcQueue.push(word);
        } else if (rating === 1) {
          newInterval = 1;
          state.srs[word.id] = { interval: newInterval, reps: prev.reps + 1, nextReview: addDays(newInterval) };
        } else if (rating === 2) {
          newInterval = prev.interval >= 3 ? Math.round(prev.interval * 2) : 3;
          state.srs[word.id] = { interval: newInterval, reps: prev.reps + 1, nextReview: addDays(newInterval) };
        } else if (rating === 3) {
          newInterval = prev.interval >= 7 ? Math.round(prev.interval * 2.5) : 7;
          state.srs[word.id] = { interval: newInterval, reps: prev.reps + 1, nextReview: addDays(newInterval) };
        }

        recordActivity();
        saveState();
        fcIndex++;
        fcFlipped = false;
        fcEvalChecked = false;
        fcEvalResult = null;
        renderFlashcard();
      }

      document.getElementById('btnFcPrev').addEventListener('click', prevLearnFlashcard);
      document.getElementById('btnFcFlip').addEventListener('click', flipFlashcard);
      document.getElementById('btnFcNext').addEventListener('click', nextLearnFlashcard);
      document.getElementById('btnFcShuffle').addEventListener('click', () => {
        initFlashcards(true);
        showToast('Paquet mélangé');
      });

      document.querySelectorAll('.srs-btn').forEach(btn => {
        btn.addEventListener('click', () => rateFlashcard(Number(btn.dataset.rate)));
      });
      ['fcLevel', 'fcCategory', 'fcEvalPool'].forEach(id => {
        document.getElementById(id).addEventListener('change', () => initFlashcards(false));
      });
      document.getElementById('fcDir').addEventListener('change', () => {
        fcFlipped = false;
        fcEvalChecked = false;
        fcEvalResult = null;
        renderFlashcard();
      });

      /* ----------------------------------------------------------------------
         7. QUIZ DER / DIE / DAS
         ---------------------------------------------------------------------- */
      let quizPool = [];
      let quizCurrent = null;
      let quizAnswered = false;
      let quizShowHint = false;
      let quizCorrect = 0;
      let quizTotal = 0;
      let quizCurrentStreak = 0;

      function initQuiz() {
        const lvl = document.getElementById('quizLevel').value;
        const nouns = filterWordsByLevel(getAllWords(), lvl).filter(w => w.type === 'nom' && ['der', 'die', 'das'].includes(w.article));
        quizPool = shuffle(nouns);
        quizCorrect = 0;
        quizTotal = 0;
        quizCurrentStreak = 0;
        nextQuizQuestion();
      }

      function nextQuizQuestion() {
        document.getElementById('quizScore').textContent = `Score : ${quizCorrect} / ${quizTotal}`;
        document.getElementById('quizStreak').textContent = `Série : ${quizCurrentStreak}`;

        if (quizPool.length === 0) {
          document.getElementById('quizCard').innerHTML = `
            <div style="padding:1.5rem 0;">
              <div style="font-size:1.3rem; font-weight:700;">Aucun nom disponible dans ce filtre.</div>
              <p style="color:var(--text-muted); margin-top:0.4rem;">Choisis un autre niveau pour t'entraîner.</p>
            </div>
          `;
          return;
        }

        quizCurrent = quizPool.shift();
        quizPool.push(quizCurrent); // boucle continue
        quizAnswered = false;
        renderQuizCard();
      }

      function renderQuizCard(selectedArticle = null) {
        const card = document.getElementById('quizCard');
        const w = quizCurrent;

        let feedbackHtml = '';
        if (quizAnswered) {
          const isOk = selectedArticle === w.article;
          feedbackHtml = `
            <div class="feedback-box ${isOk ? 'fb-ok' : 'fb-err'}" style="text-align:left;">
              <div style="font-weight:800; margin-bottom:0.25rem;">
                ${isOk ? '✓ Exact !' : `✗ Raté — c'est ${w.article} ${w.german}`}
              </div>
              <div style="font-size:0.95rem;">
                <strong>${formatGermanWord(w, true)}</strong> · ${escapeHtml(w.french)}
                ${w.grammarInfo ? `<span style="color:var(--text-muted);"> (${escapeHtml(formatGrammarInfo(w))})</span>` : ''}
              </div>
              ${w.exampleDe ? `<div style="margin-top:0.5rem; font-size:0.88rem; color:var(--text-muted);">${escapeHtml(w.exampleDe)}</div>` : ''}
              <button class="btn btn-primary mt-1" id="btnQuizNext" style="width:100%;">Mot suivant (Entrée)</button>
            </div>
          `;
        }

        card.innerHTML = `
          <div class="flex-between" style="margin-bottom:1.25rem;">
            <span class="badge badge-level">${escapeHtml(w.level)}</span>
            <span class="badge badge-level">${escapeHtml(w.category)}</span>
          </div>
          <div style="font-size:clamp(1.8rem, 5vw, 2.5rem); font-weight:800; margin:0.75rem 0;">
            ${quizAnswered ? formatGermanWord(w, true) : `___ ${escapeHtml(w.german)}`}
          </div>
          ${quizShowHint || quizAnswered ? `<div style="color:var(--text-muted); font-weight:600;">${escapeHtml(w.french)}</div>` : '<div style="height:24px;"></div>'}
          <div class="gender-btns">
            <button class="gender-btn g-der" data-art="der" ${quizAnswered ? 'disabled' : ''}>der <small>masculin (1)</small></button>
            <button class="gender-btn g-die" data-art="die" ${quizAnswered ? 'disabled' : ''}>die <small>féminin (2)</small></button>
            <button class="gender-btn g-das" data-art="das" ${quizAnswered ? 'disabled' : ''}>das <small>neutre (3)</small></button>
          </div>
          ${feedbackHtml}
        `;

        card.querySelectorAll('.gender-btn').forEach(b => {
          b.addEventListener('click', () => answerQuiz(b.dataset.art));
        });
        const nextBtn = document.getElementById('btnQuizNext');
        if (nextBtn) nextBtn.addEventListener('click', nextQuizQuestion);
      }

      function answerQuiz(art) {
        if (quizAnswered || !quizCurrent) return;
        quizAnswered = true;
        quizTotal++;
        if (art === quizCurrent.article) {
          quizCorrect++;
          quizCurrentStreak++;
        } else {
          quizCurrentStreak = 0;
        }
        recordActivity();
        document.getElementById('quizScore').textContent = `Score : ${quizCorrect} / ${quizTotal}`;
        document.getElementById('quizStreak').textContent = `Série : ${quizCurrentStreak}`;
        renderQuizCard(art);
      }

      document.getElementById('quizLevel').addEventListener('change', initQuiz);
      document.getElementById('quizReset').addEventListener('click', initQuiz);
      document.getElementById('quizToggleHint').addEventListener('click', (e) => {
        quizShowHint = !quizShowHint;
        e.target.textContent = quizShowHint ? 'Masquer la traduction' : 'Afficher la traduction';
        if (quizCurrent) renderQuizCard();
      });

      /* ----------------------------------------------------------------------
         8. EXERCICE ÉCRIT (TRADUCTION ACTIVE)
         ---------------------------------------------------------------------- */
      let writePool = [];
      let writeCurrent = null;
      let writeAnswered = false;
      let writeCorrect = 0;
      let writeTotal = 0;

      function initWrite() {
        const lvl = document.getElementById('writeLevel').value;
        const type = document.getElementById('writeType').value;

        let list = filterWordsByLevel(getAllWords(), lvl);
        if (type === 'nom') list = list.filter(w => w.type === 'nom');
        else if (type === 'verbe') list = list.filter(w => w.type === 'verbe');
        else if (type === 'other') list = list.filter(w => w.type !== 'nom' && w.type !== 'verbe');

        writePool = shuffle(list);
        writeCorrect = 0;
        writeTotal = 0;
        nextWriteQuestion();
      }

      function stripUmlauts(str) {
        return str.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
                  .replace(/Ä/g, 'A').replace(/Ö/g, 'O').replace(/Ü/g, 'U')
                  .replace(/ß/g, 'ss');
      }

      function nextWriteQuestion() {
        document.getElementById('writeScore').textContent = `Score : ${writeCorrect} / ${writeTotal}`;
        const card = document.getElementById('writeCard');
        if (writePool.length === 0) {
          card.innerHTML = `<p style="text-align:center; padding:1.5rem; color:var(--text-muted);">Aucun mot dans cette sélection.</p>`;
          return;
        }
        writeCurrent = writePool.shift();
        writePool.push(writeCurrent);
        writeAnswered = false;
        renderWriteCard();
      }

      function renderWriteCard(feedback = null) {
        const card = document.getElementById('writeCard');
        const w = writeCurrent;
        const reqArt = document.getElementById('writeRequireArticle').checked;
        const needsArt = w.type === 'nom' && w.article && reqArt;

        card.innerHTML = `
          <div class="flex-between" style="margin-bottom:1rem;">
            <span class="badge badge-level">${escapeHtml(w.level)} · ${escapeHtml(w.type)}</span>
            <span class="badge badge-level">${escapeHtml(w.category)}</span>
          </div>
          <div style="font-size:1.5rem; font-weight:800; margin-bottom:0.25rem;">${escapeHtml(w.french)}</div>
          <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
            ${needsArt ? 'Écris l’article (der/die/das) + le nom avec sa majuscule.' : 'Écris la traduction allemande.'}
          </div>

          <form id="writeForm">
            <input type="text" id="writeInput" class="form-control" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
              placeholder="${needsArt ? 'ex: der Tisch' : 'Ta réponse en allemand...'}" ${writeAnswered ? 'disabled' : ''}>

            <div class="umlaut-bar">
              ${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch => `<button type="button" class="umlaut-key" data-ch="${ch}">${ch}</button>`).join('')}
            </div>

            ${!writeAnswered ? `<button type="submit" class="btn btn-primary" style="width:100%;">Vérifier</button>` : ''}
          </form>

          ${feedback ? `
            <div class="feedback-box ${feedback.cls}">
              <div style="font-weight:800; margin-bottom:0.3rem;">${feedback.title}</div>
              <div style="font-size:1.05rem; margin-bottom:0.35rem;">
                Réponse : <strong>${formatGermanWord(w, true)}</strong>
                ${w.grammarInfo ? `<span style="font-size:0.88rem; color:var(--text-muted);"> (${escapeHtml(formatGrammarInfo(w))})</span>` : ''}
              </div>
              ${w.exampleDe ? `
                <div style="font-size:0.88rem; color:var(--text-muted); margin-top:0.4rem;">
                  <strong>Ex :</strong> ${escapeHtml(w.exampleDe)}<br>${escapeHtml(w.exampleFr || '')}
                </div>
              ` : ''}
              <button class="btn btn-primary mt-1" id="btnWriteNext" style="width:100%;">Mot suivant (Entrée)</button>
            </div>
          ` : ''}
        `;

        const input = document.getElementById('writeInput');
        if (!writeAnswered && input) {
          input.focus();
          card.querySelectorAll('.umlaut-key').forEach(btn => {
            btn.addEventListener('click', () => {
              const start = input.selectionStart || input.value.length;
              const end = input.selectionEnd || input.value.length;
              input.value = input.value.slice(0, start) + btn.dataset.ch + input.value.slice(end);
              input.focus();
              input.setSelectionRange(start + 1, start + 1);
            });
          });
          document.getElementById('writeForm').addEventListener('submit', (e) => {
            e.preventDefault();
            checkWriteAnswer(input.value.trim());
          });
        }

        const nextBtn = document.getElementById('btnWriteNext');
        if (nextBtn) {
          nextBtn.addEventListener('click', nextWriteQuestion);
          nextBtn.focus();
        }
      }

      function checkWriteAnswer(userVal) {
        if (writeAnswered || !writeCurrent) return;
        writeAnswered = true;
        writeTotal++;
        const w = writeCurrent;
        const reqArt = document.getElementById('writeRequireArticle').checked;
        const needsArt = w.type === 'nom' && w.article && reqArt;
        const expected = needsArt ? `${w.article} ${w.german}` : w.german;

        let feedback = { cls: 'fb-err', title: '✗ Pas tout à fait' };

        if (userVal === expected) {
          writeCorrect++;
          feedback = { cls: 'fb-ok', title: '✓ Parfait !' };
        } else if (userVal.toLowerCase() === expected.toLowerCase()) {
          writeCorrect++;
          feedback = { cls: 'fb-warn', title: '⚠ Presque parfait ! Attention à la majuscule sur les noms allemands.' };
        } else if (stripUmlauts(userVal.toLowerCase()) === stripUmlauts(expected.toLowerCase())) {
          writeCorrect++;
          feedback = { cls: 'fb-warn', title: '⚠ Presque parfait ! Attention aux Umlaute (ä, ö, ü) ou au ß.' };
        } else if (needsArt) {
          // Vérifie si le nom est bon mais l'article faux
          const parts = userVal.split(/\s+/);
          const userNoun = parts.length > 1 ? parts.slice(1).join(' ') : parts[0];
          if (userNoun.toLowerCase() === w.german.toLowerCase()) {
            feedback = { cls: 'fb-warn', title: `⚠ Le mot est bon, mais l'article est « ${w.article} » !` };
          }
        }

        recordActivity();
        document.getElementById('writeScore').textContent = `Score : ${writeCorrect} / ${writeTotal}`;
        renderWriteCard(feedback);
      }

      ['writeLevel', 'writeType', 'writeRequireArticle'].forEach(id => {
        document.getElementById(id).addEventListener('change', initWrite);
      });

      /* ----------------------------------------------------------------------
         9. LEXIQUE, MOTS PERSONNELS & SAUVEGARDE HORS LIGNE
         ---------------------------------------------------------------------- */
      function renderLexicon() {
        const q = document.getElementById('lexSearch').value.trim().toLowerCase();
        const lvl = document.getElementById('lexLevel').value;
        const cat = document.getElementById('lexCategory').value;
        const type = document.getElementById('lexType').value;
        const status = document.getElementById('lexStatus').value;

        let list = filterWordsByLevel(getAllWords(), lvl);
        if (cat !== 'ALL') list = list.filter(w => w.category === cat);
        if (type !== 'ALL') list = list.filter(w => w.type === type);
        if (status !== 'ALL') list = list.filter(w => getWordStatus(w.id) === status);
        if (q) {
          list = list.filter(w =>
            w.german.toLowerCase().includes(q) ||
            w.french.toLowerCase().includes(q) ||
            (w.article && `${w.article} ${w.german}`.toLowerCase().includes(q))
          );
        }

        document.getElementById('lexCount').textContent = `${list.length} mot${list.length > 1 ? 's' : ''} affiché${list.length > 1 ? 's' : ''}`;
        const container = document.getElementById('lexList');

        if (list.length === 0) {
          container.innerHTML = `<div class="card" style="text-align:center; color:var(--text-muted);">Aucun mot ne correspond à ta recherche.</div>`;
          return;
        }

        container.innerHTML = list.map(w => {
          const st = getWordStatus(w.id);
          const stBadge = st === 'mastered'
            ? '<span class="badge badge-success">Maîtrisé</span>'
            : st === 'learning'
              ? '<span class="badge badge-warning">En cours</span>'
              : '<span class="badge badge-level">Nouveau</span>';

          return `
            <div class="vocab-item">
              <div class="vocab-item-head">
                <div>
                  <div class="vocab-word-main">${formatGermanWord(w, true)} <span style="font-weight:400; color:var(--text-muted);">— ${escapeHtml(w.french)}</span></div>
                  ${w.grammarInfo ? `<div style="font-size:0.83rem; color:var(--text-muted);">${escapeHtml(formatGrammarInfo(w))}</div>` : ''}
                </div>
                <div class="vocab-meta">
                  <span class="badge badge-level">${escapeHtml(w.level)}</span>
                  <span class="badge badge-level">${escapeHtml(w.category)}</span>
                  ${stBadge}
                  ${w.isCustom ? `
                    <button class="btn btn-secondary btn-sm" data-edit="${w.id}">Modifier</button>
                    <button class="btn btn-danger btn-sm" data-del="${w.id}">Suppr.</button>
                  ` : ''}
                </div>
              </div>
              ${w.exampleDe ? `
                <div style="font-size:0.86rem; color:var(--text-muted); border-top:1px solid var(--border); padding-top:0.4rem;">
                  <strong style="color:var(--text);">${escapeHtml(w.exampleDe)}</strong> · ${escapeHtml(w.exampleFr || '')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

        container.querySelectorAll('[data-edit]').forEach(b => {
          b.addEventListener('click', () => openWordModal(b.dataset.edit));
        });
        container.querySelectorAll('[data-del]').forEach(b => {
          b.addEventListener('click', () => {
            openConfirm('Supprimer ce mot ?', 'Ce mot personnel sera définitivement supprimé de ta liste.', () => {
              state.customWords = state.customWords.filter(x => x.id !== b.dataset.del);
              delete state.srs[b.dataset.del];
              saveState();
              populateCategorySelects();
              renderLexicon();
              showToast('Mot supprimé');
            });
          });
        });
      }

      ['lexSearch', 'lexLevel', 'lexCategory', 'lexType', 'lexStatus'].forEach(id => {
        document.getElementById(id).addEventListener('input', renderLexicon);
        document.getElementById(id).addEventListener('change', renderLexicon);
      });

      // Modale Ajout / Modification
      function openWordModal(editId = null) {
        const form = document.getElementById('wordForm');
        form.reset();
        document.getElementById('wfId').value = '';
        document.getElementById('wordModalTitle').textContent = editId ? 'Modifier mon mot' : 'Ajouter un mot personnel';

        if (editId) {
          const w = state.customWords.find(x => x.id === editId);
          if (w) {
            document.getElementById('wfId').value = w.id;
            document.getElementById('wfLevel').value = w.level;
            document.getElementById('wfType').value = w.type;
            document.getElementById('wfArticle').value = w.article || '';
            document.getElementById('wfCategory').value = w.category;
            document.getElementById('wfGerman').value = w.german;
            document.getElementById('wfFrench').value = w.french;
            document.getElementById('wfGrammar').value = w.grammarInfo || '';
            document.getElementById('wfExDe').value = w.exampleDe || '';
            document.getElementById('wfExFr').value = w.exampleFr || '';
          }
        }
        toggleArticleField();
        document.getElementById('wordModal').classList.add('open');
      }

      function toggleArticleField() {
        const isNom = document.getElementById('wfType').value === 'nom';
        document.getElementById('wfArticleGroup').style.opacity = isNom ? '1' : '0.45';
        if (!isNom) document.getElementById('wfArticle').value = '';
      }

      document.getElementById('wfType').addEventListener('change', toggleArticleField);
      document.getElementById('btnOpenAddModal').addEventListener('click', () => openWordModal());
      document.getElementById('btnCloseWordModal').addEventListener('click', () => document.getElementById('wordModal').classList.remove('open'));
      document.getElementById('btnCancelWordModal').addEventListener('click', () => document.getElementById('wordModal').classList.remove('open'));

      document.getElementById('wordForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('wfId').value || `custom_${Date.now()}`;
        const type = document.getElementById('wfType').value;
        const entry = {
          id,
          isCustom: true,
          level: document.getElementById('wfLevel').value,
          type,
          article: type === 'nom' ? document.getElementById('wfArticle').value : '',
          category: document.getElementById('wfCategory').value.trim() || 'Mes mots',
          german: document.getElementById('wfGerman').value.trim(),
          french: document.getElementById('wfFrench').value.trim(),
          grammarInfo: document.getElementById('wfGrammar').value.trim(),
          exampleDe: document.getElementById('wfExDe').value.trim(),
          exampleFr: document.getElementById('wfExFr').value.trim()
        };

        const idx = state.customWords.findIndex(x => x.id === id);
        if (idx >= 0) state.customWords[idx] = entry;
        else state.customWords.unshift(entry);

        saveState();
        populateCategorySelects();
        document.getElementById('wordModal').classList.remove('open');
        renderLexicon();
        showToast(idx >= 0 ? 'Mot modifié' : 'Mot ajouté à ton lexique');
      });

      // Export / Import / Reset
      document.getElementById('btnExport').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `deutschflow_sauvegarde_${getTodayStr()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Sauvegarde exportée');
      });

      document.getElementById('inputImport').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || typeof parsed !== 'object') throw new Error('Format invalide');
            state = Object.assign(defaultState(), parsed);
            saveState();
            applyTheme();
            populateCategorySelects();
            renderLexicon();
            showToast('Sauvegarde importée avec succès');
          } catch (err) {
            showToast('Fichier de sauvegarde invalide');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      document.getElementById('btnResetProgress').addEventListener('click', () => {
        openConfirm(
          'Réinitialiser la progression ?',
          'Ton historique de révision (SRS), tes scores de conjugaison/grammaire et ta série seront remis à zéro. Tes mots personnels seront conservés.',
          () => {
            state.srs = {};
            state.streak = { count: 0, lastDate: null };
            state.conjStats = { correct: 0, total: 0 };
            state.gramStats = { correct: 0, total: 0 };
            saveState();
            renderLexicon();
            showToast('Progression réinitialisée');
          }
        );
      });

      /* ----------------------------------------------------------------------
         10. CONJUGAISON (36 VERBES + 48 EXERCICES EN CONTEXTE)
         ---------------------------------------------------------------------- */
      
      let conjSubTab = 'ref';
      let conjTrainPool = [];
      let conjCurrent = null;
      let conjAnswered = false;
      let conjSessOk = 0;
      let conjSessTot = 0;

      function setConjSubTab(sub) {
        conjSubTab = sub;
        document.querySelectorAll('[data-conjsub]').forEach(b => {
          b.classList.toggle('active', b.dataset.conjsub === sub);
        });
        document.getElementById('conj-sub-ref').classList.toggle('hidden', sub !== 'ref');
        document.getElementById('conj-sub-train').classList.toggle('hidden', sub !== 'train');
        if (sub === 'train' && conjTrainPool.length === 0) initConjTrain();
      }

      document.querySelectorAll('[data-conjsub]').forEach(btn => {
        btn.addEventListener('click', () => setConjSubTab(btn.dataset.conjsub));
      });

      function initConjugationTab() {
        document.getElementById('conjSessionScore').textContent = `Score : ${conjSessOk} / ${conjSessTot}`;
        populateVerbSelector();
        if (conjSubTab === 'train' && !conjCurrent) initConjTrain();
      }

      function populateVerbSelector() {
        const lvl = document.getElementById('conjFilterLevel').value;
        const cat = document.getElementById('conjFilterCat').value;
        let list = VERB_TABLES;
        if (lvl !== 'ALL') list = list.filter(v => v.level === lvl);
        if (cat !== 'ALL') list = list.filter(v => v.category === cat);

        const sel = document.getElementById('conjVerbSelect');
        const prev = sel.value;
        if (list.length === 0) {
          sel.innerHTML = '<option value="">Aucun verbe</option>';
          document.getElementById('conjTableDisplay').innerHTML = '<div class="card" style="color:var(--text-muted);">Aucun verbe dans ce filtre.</div>';
          return;
        }
        sel.innerHTML = list.map(v => `<option value="${v.infinitive}">${v.infinitive} (${v.meaning}) — ${v.level}</option>`).join('');
        if (list.some(v => v.infinitive === prev)) sel.value = prev;
        renderVerbTable(sel.value);
      }

      function renderVerbTable(infinitive) {
        const v = VERB_TABLES.find(x => x.infinitive === infinitive);
        const box = document.getElementById('conjTableDisplay');
        if (!v) return;

        const buildRows = (arr) => arr.map((form, i) => `
          <tr>
            <td class="conj-pron">${PRONOUN_LABELS[i]}</td>
            <td class="conj-form">${escapeHtml(form)}</td>
          </tr>
        `).join('');

        box.innerHTML = `
          <div class="card" style="margin-bottom:1rem;">
            <div class="flex-between">
              <div>
                <span style="font-size:1.45rem; font-weight:800;">${escapeHtml(v.infinitive)}</span>
                <span style="font-size:1.05rem; color:var(--text-muted); margin-left:0.5rem;">— ${escapeHtml(v.meaning)}</span>
              </div>
              <div class="flex-gap">
                <span class="badge badge-level">${escapeHtml(v.level)}</span>
                <span class="badge badge-other">${escapeHtml(v.category)}</span>
                <span class="badge badge-das">Perfekt : ${escapeHtml(v.aux)} ${escapeHtml(v.partizip2)}</span>
              </div>
            </div>
            <div class="gram-rule" style="margin-bottom:0;">${escapeHtml(v.note)}</div>
          </div>

          <div class="conj-grid">
            <div class="conj-box">
              <h3>Präsens <span class="badge badge-level">Présent</span></h3>
              <table class="conj-table"><tbody>${buildRows(v.praesens)}</tbody></table>
            </div>
            <div class="conj-box">
              <h3>Perfekt <span class="badge badge-das">${escapeHtml(v.aux)} + ${escapeHtml(v.partizip2)}</span></h3>
              <table class="conj-table"><tbody>
                ${['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'].map((p, idx) => {
                  const auxForms = v.aux === 'ist'
                    ? ['bin', 'bist', 'ist', 'sind', 'seid', 'sind']
                    : ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
                  return `<tr><td class="conj-pron">${p}</td><td class="conj-form"><span class="ending-hl">${auxForms[idx]}</span> ... ${escapeHtml(v.partizip2)}</td></tr>`;
                }).join('')}
              </tbody></table>
            </div>
            <div class="conj-box">
              <h3>Präteritum <span class="badge badge-level">Passé écrit / récit</span></h3>
              <table class="conj-table"><tbody>${buildRows(v.praeteritum)}</tbody></table>
            </div>
            <div class="conj-box">
              <h3>Konjunktiv II & Imperativ <span class="badge badge-other">Politesse / Hypothèse</span></h3>
              <table class="conj-table"><tbody>${buildRows(v.konjunktiv2)}</tbody></table>
              <div style="margin-top:0.75rem; padding-top:0.65rem; border-top:1px solid var(--border); font-size:0.88rem;">
                <strong>Imperativ :</strong>
                <span style="margin-left:0.4rem;">du : <strong>${escapeHtml(v.imperativ[0])}</strong></span> ·
                <span>ihr : <strong>${escapeHtml(v.imperativ[1])}</strong></span> ·
                <span>Sie : <strong>${escapeHtml(v.imperativ[2])}</strong></span>
              </div>
            </div>
          </div>
        `;
      }

      ['conjFilterLevel', 'conjFilterCat'].forEach(id => {
        document.getElementById(id).addEventListener('change', populateVerbSelector);
      });
      document.getElementById('conjVerbSelect').addEventListener('change', (e) => renderVerbTable(e.target.value));

      // Entraînement Conjugaison
      function initConjTrain() {
        const lvl = document.getElementById('conjTrainLevel').value;
        const tense = document.getElementById('conjTrainTense').value;
        let list = CONJ_EXERCISES;
        if (lvl !== 'ALL') list = list.filter(x => x.level === lvl);
        if (tense !== 'ALL') list = list.filter(x => x.tense === tense);
        conjTrainPool = shuffle(list);
        nextConjQuestion();
      }

      function nextConjQuestion() {
        document.getElementById('conjSessionScore').textContent = `Score : ${conjSessOk} / ${conjSessTot}`;
        const card = document.getElementById('conjTrainCard');
        if (conjTrainPool.length === 0) {
          card.innerHTML = `<p style="text-align:center; padding:1.5rem; color:var(--text-muted);">Aucun exercice dans cette combinaison de filtres.</p>`;
          return;
        }
        conjCurrent = conjTrainPool.shift();
        conjTrainPool.push(conjCurrent);
        conjAnswered = false;
        renderConjTrainCard();
      }

      function normalizeConj(str) {
        return str.trim().toLowerCase().replace(/\s*\.\.\.\s*/g, ' ').replace(/\s+/g, ' ');
      }

      function renderConjTrainCard(feedback = null, chosenOpt = null) {
        const card = document.getElementById('conjTrainCard');
        const q = conjCurrent;
        const mode = document.getElementById('conjTrainMode').value;

        let interactionHtml = '';
        if (mode === 'MCQ') {
          const opts = q._shuffledOpts || (q._shuffledOpts = shuffle(q.options));
          interactionHtml = `
            <div class="mcq-options">
              ${opts.map(opt => {
                let extraCls = '';
                if (conjAnswered) {
                  if (opt === q.answer) extraCls = 'mcq-correct';
                  else if (opt === chosenOpt) extraCls = 'mcq-wrong';
                }
                return `<button type="button" class="mcq-btn ${extraCls}" data-opt="${escapeHtml(opt)}" ${conjAnswered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
              }).join('')}
            </div>
          `;
        } else {
          interactionHtml = `
            <form id="conjWriteForm" class="mt-1">
              <input type="text" id="conjInput" class="form-control" autocomplete="off" spellcheck="false"
                placeholder="ex: kommst  ou  haben gegessen" ${conjAnswered ? 'disabled' : ''}>
              <div class="umlaut-bar">
                ${['ä', 'ö', 'ü', 'ß'].map(ch => `<button type="button" class="umlaut-key" data-ch="${ch}">${ch}</button>`).join('')}
              </div>
              ${!conjAnswered ? `<button type="submit" class="btn btn-primary" style="width:100%;">Vérifier</button>` : ''}
            </form>
          `;
        }

        card.innerHTML = `
          <div class="flex-between" style="margin-bottom:1rem;">
            <span class="badge badge-level">${escapeHtml(q.level)}</span>
            <span class="badge badge-other">${escapeHtml(q.tense)}</span>
          </div>
          <div style="font-size:1.25rem; font-weight:800; line-height:1.4; margin-bottom:0.5rem;">
            ${escapeHtml(q.sentence)}
          </div>
          <div style="font-size:0.84rem; color:var(--text-muted);">
            ${q.answer.includes('...') ? 'Pour les formes en deux parties (Perfekt / séparable), sépare par un espace ou « ... ».' : 'Complète avec la forme conjuguée exacte.'}
          </div>
          ${interactionHtml}
          ${feedback ? `
            <div class="feedback-box ${feedback.cls}">
              <div style="font-weight:800; margin-bottom:0.25rem;">${feedback.title}</div>
              <div style="margin-bottom:0.35rem;">Réponse attendue : <strong>${escapeHtml(q.answer)}</strong></div>
              <div style="font-size:0.88rem; color:var(--text-muted);">${escapeHtml(q.explanation)}</div>
              <button class="btn btn-primary mt-1" id="btnConjNext" style="width:100%;">Exercice suivant (Entrée)</button>
            </div>
          ` : ''}
        `;

        if (mode === 'MCQ') {
          card.querySelectorAll('.mcq-btn').forEach(b => {
            b.addEventListener('click', () => checkConjAnswer(b.dataset.opt, b.dataset.opt));
          });
        } else {
          const inp = document.getElementById('conjInput');
          if (!conjAnswered && inp) {
            inp.focus();
            card.querySelectorAll('.umlaut-key').forEach(btn => {
              btn.addEventListener('click', () => {
                const s = inp.selectionStart || inp.value.length;
                const e = inp.selectionEnd || inp.value.length;
                inp.value = inp.value.slice(0, s) + btn.dataset.ch + inp.value.slice(e);
                inp.focus();
                inp.setSelectionRange(s + 1, s + 1);
              });
            });
            document.getElementById('conjWriteForm').addEventListener('submit', (e) => {
              e.preventDefault();
              checkConjAnswer(inp.value);
            });
          }
        }

        const nextBtn = document.getElementById('btnConjNext');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            delete conjCurrent._shuffledOpts;
            nextConjQuestion();
          });
          nextBtn.focus();
        }
      }

      function checkConjAnswer(userVal, chosenOpt = null) {
        if (conjAnswered || !conjCurrent) return;
        conjAnswered = true;
        conjSessTot++;
        state.conjStats.total++;

        const ok = normalizeConj(userVal) === normalizeConj(conjCurrent.answer);
        if (ok) {
          conjSessOk++;
          state.conjStats.correct++;
        }
        recordActivity();
        saveState();
        document.getElementById('conjSessionScore').textContent = `Score : ${conjSessOk} / ${conjSessTot}`;
        renderConjTrainCard({
          cls: ok ? 'fb-ok' : 'fb-err',
          title: ok ? '✓ Exact !' : '✗ Incorrect'
        }, chosenOpt);
      }

      ['conjTrainLevel', 'conjTrainTense', 'conjTrainMode'].forEach(id => {
        document.getElementById(id).addEventListener('change', () => {
          if (conjCurrent) delete conjCurrent._shuffledOpts;
          initConjTrain();
        });
      });

      /* ----------------------------------------------------------------------
         11. GRAMMAIRE (FICHES A1 → B1.1 + 52 EXERCICES COMMENTÉS)
         ---------------------------------------------------------------------- */
      
      let gramSubTab = 'sheets';
      let gramTrainPool = [];
      let gramCurrent = null;
      let gramAnswered = false;
      let gramSessOk = 0;
      let gramSessTot = 0;

      function setGramSubTab(sub) {
        gramSubTab = sub;
        document.querySelectorAll('[data-gramsub]').forEach(b => {
          b.classList.toggle('active', b.dataset.gramsub === sub);
        });
        document.getElementById('gram-sub-sheets').classList.toggle('hidden', sub !== 'sheets');
        document.getElementById('gram-sub-train').classList.toggle('hidden', sub !== 'train');
        if (sub === 'train' && gramTrainPool.length === 0) initGramTrain();
      }

      document.querySelectorAll('[data-gramsub]').forEach(btn => {
        btn.addEventListener('click', () => setGramSubTab(btn.dataset.gramsub));
      });

      function initGrammarTab() {
        document.getElementById('gramSessionScore').textContent = `Score : ${gramSessOk} / ${gramSessTot}`;
        renderGrammarSheets();
        if (gramSubTab === 'train' && !gramCurrent) initGramTrain();
      }

      function renderGrammarSheets() {
        const lvl = document.getElementById('gramSheetLevel').value;
        const list = lvl === 'ALL' ? GRAMMAR_SHEETS : GRAMMAR_SHEETS.filter(s => s.level === lvl);
        const container = document.getElementById('gramSheetsContainer');

        container.innerHTML = list.map(s => `
          <div class="gram-card">
            <div class="flex-between">
              <h3>${escapeHtml(s.title)}</h3>
              <span class="badge badge-level">${escapeHtml(s.level)}</span>
            </div>
            <div class="gram-rule">${escapeHtml(s.rule).replace(/\n/g, '<br>')}</div>
            ${s.tableHtml || ''}
            <div class="gram-examples">
              ${s.examples.map(ex => `
                <div class="gram-ex-item">
                  <div style="font-weight:700;">${escapeHtml(ex.de)}</div>
                  <div style="color:var(--text-muted); font-size:0.85rem;">${escapeHtml(ex.fr)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('');
      }

      document.getElementById('gramSheetLevel').addEventListener('change', renderGrammarSheets);

      function initGramTrain() {
        const lvl = document.getElementById('gramTrainLevel').value;
        const topic = document.getElementById('gramTrainTopic').value;
        let list = GRAM_EXERCISES;
        if (lvl !== 'ALL') list = list.filter(x => x.level === lvl);
        if (topic !== 'ALL') list = list.filter(x => x.topic === topic);
        gramTrainPool = shuffle(list);
        nextGramQuestion();
      }

      function nextGramQuestion() {
        document.getElementById('gramSessionScore').textContent = `Score : ${gramSessOk} / ${gramSessTot}`;
        const card = document.getElementById('gramTrainCard');
        if (gramTrainPool.length === 0) {
          card.innerHTML = `<p style="text-align:center; padding:1.5rem; color:var(--text-muted);">Aucune question dans cette sélection.</p>`;
          return;
        }
        gramCurrent = gramTrainPool.shift();
        gramTrainPool.push(gramCurrent);
        gramAnswered = false;
        renderGramTrainCard();
      }

      function renderGramTrainCard(feedback = null, chosenOpt = null) {
        const card = document.getElementById('gramTrainCard');
        const q = gramCurrent;
        const mode = document.getElementById('gramTrainMode').value;

        let interactionHtml = '';
        if (mode === 'MCQ') {
          const opts = q._shuffledOpts || (q._shuffledOpts = shuffle(q.options));
          interactionHtml = `
            <div class="mcq-options">
              ${opts.map(opt => {
                let extraCls = '';
                if (gramAnswered) {
                  if (opt === q.answer) extraCls = 'mcq-correct';
                  else if (opt === chosenOpt) extraCls = 'mcq-wrong';
                }
                return `<button type="button" class="mcq-btn ${extraCls}" data-opt="${escapeHtml(opt)}" ${gramAnswered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
              }).join('')}
            </div>
          `;
        } else {
          interactionHtml = `
            <form id="gramWriteForm" class="mt-1">
              <input type="text" id="gramInput" class="form-control" autocomplete="off" spellcheck="false"
                placeholder="Complète le mot manquant..." ${gramAnswered ? 'disabled' : ''}>
              <div class="umlaut-bar">
                ${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch => `<button type="button" class="umlaut-key" data-ch="${ch}">${ch}</button>`).join('')}
              </div>
              ${!gramAnswered ? `<button type="submit" class="btn btn-primary" style="width:100%;">Vérifier</button>` : ''}
            </form>
          `;
        }

        card.innerHTML = `
          <div class="flex-between" style="margin-bottom:1rem;">
            <span class="badge badge-level">${escapeHtml(q.level)}</span>
            <span class="badge badge-other">${escapeHtml(q.topic)}</span>
          </div>
          <div style="font-size:1.22rem; font-weight:800; line-height:1.45; margin-bottom:0.5rem;">
            ${escapeHtml(q.prompt)}
          </div>
          ${interactionHtml}
          ${feedback ? `
            <div class="feedback-box ${feedback.cls}">
              <div style="font-weight:800; margin-bottom:0.25rem;">${feedback.title}</div>
              <div style="margin-bottom:0.35rem;">Réponse correcte : <strong>${escapeHtml(q.answer)}</strong></div>
              <div style="font-size:0.88rem; color:var(--text-muted);">${escapeHtml(q.explanation)}</div>
              <button class="btn btn-primary mt-1" id="btnGramNext" style="width:100%;">Question suivante (Entrée)</button>
            </div>
          ` : ''}
        `;

        if (mode === 'MCQ') {
          card.querySelectorAll('.mcq-btn').forEach(b => {
            b.addEventListener('click', () => checkGramAnswer(b.dataset.opt, b.dataset.opt));
          });
        } else {
          const inp = document.getElementById('gramInput');
          if (!gramAnswered && inp) {
            inp.focus();
            card.querySelectorAll('.umlaut-key').forEach(btn => {
              btn.addEventListener('click', () => {
                const s = inp.selectionStart || inp.value.length;
                const e = inp.selectionEnd || inp.value.length;
                inp.value = inp.value.slice(0, s) + btn.dataset.ch + inp.value.slice(e);
                inp.focus();
                inp.setSelectionRange(s + 1, s + 1);
              });
            });
            document.getElementById('gramWriteForm').addEventListener('submit', (e) => {
              e.preventDefault();
              checkGramAnswer(inp.value);
            });
          }
        }

        const nextBtn = document.getElementById('btnGramNext');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            delete gramCurrent._shuffledOpts;
            nextGramQuestion();
          });
          nextBtn.focus();
        }
      }

      function checkGramAnswer(userVal, chosenOpt = null) {
        if (gramAnswered || !gramCurrent) return;
        gramAnswered = true;
        gramSessTot++;
        state.gramStats.total++;

        const ok = userVal.trim().toLowerCase() === gramCurrent.answer.trim().toLowerCase();
        if (ok) {
          gramSessOk++;
          state.gramStats.correct++;
        }
        recordActivity();
        saveState();
        document.getElementById('gramSessionScore').textContent = `Score : ${gramSessOk} / ${gramSessTot}`;
        renderGramTrainCard({
          cls: ok ? 'fb-ok' : 'fb-err',
          title: ok ? '✓ Exact !' : '✗ Incorrect'
        }, chosenOpt);
      }

      ['gramTrainLevel', 'gramTrainTopic', 'gramTrainMode'].forEach(id => {
        document.getElementById(id).addEventListener('change', () => {
          if (gramCurrent) delete gramCurrent._shuffledOpts;
          initGramTrain();
        });
      });

      /* ----------------------------------------------------------------------
         12. RACCOURCIS CLAVIER GLOBAUX
         ---------------------------------------------------------------------- */
      document.addEventListener('keydown', (e) => {
        // Ignore si un champ de saisie ou une modale est actif
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
        if (document.querySelector('.modal-backdrop.open')) return;

        if (activeTab === 'flashcards') {
          if (fcSubMode === 'learn') {
            if (e.code === 'Space') { e.preventDefault(); flipFlashcard(); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); prevLearnFlashcard(); }
            if (e.key === 'ArrowRight') { e.preventDefault(); nextLearnFlashcard(); }
          } else if (fcSubMode === 'eval' && fcEvalChecked) {
            if (e.key === '1') rateFlashcard(0);
            if (e.key === '2') rateFlashcard(1);
            if (e.key === '3') rateFlashcard(2);
            if (e.key === '4') rateFlashcard(3);
          }
        } else if (activeTab === 'quiz') {
          if (!quizAnswered) {
            if (e.key === '1') answerQuiz('der');
            if (e.key === '2') answerQuiz('die');
            if (e.key === '3') answerQuiz('das');
          } else if (e.key === 'Enter') {
            nextQuizQuestion();
          }
        }
      });

      /* ----------------------------------------------------------------------
         13. INITIALISATION
         ---------------------------------------------------------------------- */
      loadState();
      applyTheme();
      populateCategorySelects();
      renderDashboard();
    })();

