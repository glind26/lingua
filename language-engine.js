/* Lingua Language Engine v2
 * Local-first segmentation and starter lexicons, with optional online lookups.
 * Online sources: Wiktionary REST API (all six languages), Jisho (Japanese),
 * pinyin-pro (Mandarin readings), and MyMemory (contextual translation).
 * Remote services are best-effort; results are cached and never required to read.
 */
(function (root) {
  'use strict';
  const CACHE_KEY = 'lingua_engine_cache_v3';
  let cache = {};
  try { cache = JSON.parse(root.localStorage?.getItem(CACHE_KEY) || '{}'); } catch (_) {}
  const saveCache = () => { try { root.localStorage?.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (_) {} };
  const locales = {fr:'fr-FR',de:'de-DE',it:'it-IT',es:'es-ES',zh:'zh-CN',ja:'ja-JP'};
  const labels = {fr:'French',de:'German',it:'Italian',es:'Spanish',zh:'Chinese',ja:'Japanese'};
  const languageNames = {fr:'French',de:'German',it:'Italian',es:'Spanish',zh:'Chinese',ja:'Japanese'};

  const lexicon = {
    zh: {
      '你好':['hello','greeting','nǐ hǎo'],'谢谢':['thank you','expression','xiè xie'],'再见':['goodbye','expression','zài jiàn'],
      '中国':['China','noun','Zhōngguó'],'中文':['Chinese language','noun','Zhōngwén'],'朋友':['friend','noun','péng you'],
      '今天':['today','time word','jīn tiān'],'明天':['tomorrow','time word','míng tiān'],'昨天':['yesterday','time word','zuó tiān'],
      '喜欢':['to like','verb','xǐ huan'],'学习':['to study; to learn','verb','xué xí'],'学生':['student','noun','xué sheng'],
      '老师':['teacher','noun','lǎo shī'],'学校':['school','noun','xué xiào'],'咖啡':['coffee','noun','kā fēi'],
      '水':['water','noun','shuǐ'],'吃':['to eat','verb','chī'],'喝':['to drink','verb','hē'],
      '买':['to buy','verb','mǎi'],'看':['to look; to watch; to read','verb','kàn'],'书':['book','noun','shū'],
      '家':['home; family','noun','jiā'],'工作':['work; job','noun/verb','gōng zuò'],'时间':['time','noun','shí jiān'],
      '因为':['because','conjunction','yīn wèi'],'所以':['so; therefore','conjunction','suǒ yǐ'],'但是':['but; however','conjunction','dàn shì'],
      '很':['very','adverb','hěn'],'不':['not','adverb','bù'],'是':['to be','verb','shì'],'有':['to have; there is','verb','yǒu']
    },
    ja: {
      '私':['I; me','pronoun','わたし'],'あなた':['you','pronoun','あなた'],'猫':['cat','noun','ねこ'],'犬':['dog','noun','いぬ'],
      '日本':['Japan','noun','にほん'],'日本語':['Japanese language','noun','にほんご'],'学生':['student','noun','がくせい'],
      '先生':['teacher; Mr./Ms.','noun','せんせい'],'学校':['school','noun','がっこう'],'友達':['friend','noun','ともだち'],
      '今日':['today','time word','きょう'],'明日':['tomorrow','time word','あした'],'昨日':['yesterday','time word','きのう'],
      '水':['water','noun','みず'],'食べる':['to eat','verb','たべる'],'飲む':['to drink','verb','のむ'],
      '見る':['to see; to watch','verb','みる'],'行く':['to go','verb','いく'],'来る':['to come','verb','くる'],
      '好き':['liked; favorite','adjective','すき'],'本':['book','noun','ほん'],'駅':['station','noun','えき'],
      '電車':['train','noun','でんしゃ'],'時間':['time; hour','noun','じかん'],'大丈夫':['okay; all right','expression','だいじょうぶ']
    },
    fr: {'bonjour':['hello','interjection'],'bonsoir':['good evening','interjection'],'merci':['thank you','interjection'],'maison':['house; home','noun'],'livre':['book','noun'],'manger':['to eat','verb'],'boire':['to drink','verb'],'acheter':['to buy','verb'],'ami':['friend','noun'],'aujourd’hui':['today','adverb'],'être':['to be','verb'],'avoir':['to have','verb'],'faire':['to do; to make','verb']},
    de: {'hallo':['hello','interjection'],'danke':['thank you','interjection'],'haus':['house','noun'],'buch':['book','noun'],'essen':['to eat; food','verb/noun'],'trinken':['to drink','verb'],'freund':['friend','noun'],'heute':['today','adverb'],'sein':['to be','verb'],'haben':['to have','verb'],'machen':['to do; to make','verb']},
    it: {'ciao':['hello; bye','interjection'],'grazie':['thank you','interjection'],'casa':['house; home','noun'],'libro':['book','noun'],'mangiare':['to eat','verb'],'bere':['to drink','verb'],'amico':['friend','noun'],'oggi':['today','adverb'],'essere':['to be','verb'],'avere':['to have','verb'],'fare':['to do; to make','verb']},
    es: {'hola':['hello','interjection'],'gracias':['thank you','interjection'],'casa':['house; home','noun'],'libro':['book','noun'],'comer':['to eat','verb'],'beber':['to drink','verb'],'amigo':['friend','noun'],'hoy':['today','adverb'],'ser':['to be','verb'],'estar':['to be','verb'],'tener':['to have','verb'],'hacer':['to do; to make','verb']}
  };

  function segment(text, lang) {
    const locale = locales[lang] || lang;
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      try {
        const seg = new Intl.Segmenter(locale, {granularity:'word'});
        return Array.from(seg.segment(text), x => ({text:x.segment, isWord:!!x.isWordLike, index:x.index}));
      } catch (_) {}
    }
    const re = /[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}]+)?|[^\p{L}\p{M}\p{N}]+/gu;
    return Array.from(text.matchAll(re), m => ({text:m[0],isWord:/[\p{L}\p{M}\p{N}]/u.test(m[0]),index:m.index}));
  }

  function lemmaCandidates(word, lang) {
    const w = word.normalize('NFC');
    const lower = lang === 'de' ? w.toLocaleLowerCase('de') : w.toLocaleLowerCase();
    const out = [w];
    if (lower !== w) out.push(lower);
    const add = (s) => { if (s && s.length >= 2 && !out.includes(s)) out.push(s); };
    // Conservative candidate generation. A candidate is only accepted if a dictionary confirms it.
    const rules = {
      fr: [[/(?:ées|és|ée|é)$/,'er'],[/(?:ais|ait|aient|ions|iez)$/,'er'],[/(?:ons|ez|ent)$/,'er'],[/(?:es|s)$/,'']],
      es: [[/(?:ando)$/,'ar'],[/(?:iendo)$/,'er'],[/(?:ados|adas|ido|ida)$/,''],[/(?:aron)$/,'ar'],[/(?:ieron)$/,'er'],[/(?:as|áis|an|es|éis|en)$/,''],[/(?:os|as)$/,'o']],
      it: [[/(?:ando)$/,'are'],[/(?:endo)$/,'ere'],[/(?:ati|ate|ato|ata)$/,'are'],[/(?:uti|ute|uto|uta)$/,'ere'],[/(?:i|e)$/,'o'],[/(?:iamo)$/,'are']],
      de: [[/(?:ern|eln)$/,''],[/(?:est|et|en|st|t)$/,''],[/(?:ern|er|e|n|s)$/,'']]
    };
    for (const [re, replacement] of (rules[lang] || [])) if (re.test(lower)) add(lower.replace(re, replacement));
    return out.slice(0, 6);
  }

  async function fetchJSON(url, timeoutMs=6500) {
    if (typeof fetch !== 'function') throw new Error('Network unavailable');
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const response = await fetch(url, {signal:controller?.signal, headers:{'Accept':'application/json'}});
      if (!response.ok) throw new Error('Lookup failed: '+response.status);
      return await response.json();
    } finally { if (timer) clearTimeout(timer); }
  }

  async function getPinyin(text) {
    const key = 'pinyin:'+text;
    if (cache[key]) return cache[key];
    try {
      if (!root.__linguaPinyinPromise) root.__linguaPinyinPromise = import('https://esm.sh/pinyin-pro@3.26.0').then(m => m.pinyin);
      const pinyin = await root.__linguaPinyinPromise;
      const result = pinyin(text, {toneType:'symbol', type:'string'});
      if (result) { cache[key] = result; saveCache(); return result; }
    } catch (_) {}
    return lexicon.zh[text]?.[2] || '';
  }

  function toHiragana(text) {
    return Array.from(String(text || ''), ch => {
      const cp=ch.codePointAt(0);
      return cp>=0x30A1 && cp<=0x30F6 ? String.fromCodePoint(cp-0x60) : ch;
    }).join('');
  }

  function toKatakana(text) {
    return Array.from(String(text || ''), ch => {
      const cp=ch.codePointAt(0);
      return cp>=0x3041 && cp<=0x3096 ? String.fromCodePoint(cp+0x60) : ch;
    }).join('');
  }

  async function lookupJapanese(text) {
    const key = 'jisho:'+text;
    if (cache[key]) return cache[key];
    try {
      const data = await fetchJSON('https://jisho.org/api/v1/search/words?keyword=' + encodeURIComponent(text));
      const item = data.data && data.data[0];
      if (item) {
        const reading = item.japanese?.[0]?.reading || '';
        const written = item.japanese?.[0]?.word || text;
        const meaning = item.senses?.[0]?.english_definitions?.slice(0,4).join('; ') || '';
        const pos = item.senses?.[0]?.parts_of_speech?.slice(0,2).join(', ') || 'word';
        const answer = {reading,meaning,pos,lemma:written,source:'Jisho'};
        cache[key] = answer; saveCache(); return answer;
      }
    } catch (_) {}
    const e = lexicon.ja[text];
    return e ? {reading:e[2],meaning:e[0],pos:e[1],lemma:text,source:'Lingua starter dictionary'} : null;
  }

  async function lookupWiktionary(term, lang) {
    const key = 'wiktionary:'+lang+':'+term;
    if (cache[key]) return cache[key];
    try {
      const data = await fetchJSON('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(term));
      const entries = data[lang] || data[languageNames[lang]] || [];
      for (const entry of entries) {
        const defs = (entry.definitions || []).map(d => ({
          meaning:(d.definition || '').replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&amp;/g,'&'),
          example:(d.examples || []).map(x => (x.text || '').replace(/<[^>]*>/g,'')).find(Boolean) || ''
        })).filter(d => d.meaning && !/^(?:past|present|perfect|imperfect|future|conditional|subjunctive)?\s*(?:participle|conjugated form|inflected form|form)\s+of\s+/i.test(d.meaning));
        if (defs.length) {
          const result = {meaning:defs.slice(0,3).map(d=>d.meaning).join('; '),pos:entry.partOfSpeech || 'word',example:defs.find(d=>d.example)?.example || '',lemma:term,source:'Wiktionary'};
          cache[key] = result; saveCache(); return result;
        }
      }
    } catch (_) {}
    return null;
  }

  async function lookupEuropean(text, lang) {
    const candidates = lemmaCandidates(text, lang);
    for (const candidate of candidates) {
      const found = await lookupWiktionary(candidate, lang);
      if (found) return {...found, lemma:candidate, inflected:candidate !== text};
    }
    const localCandidate = candidates.find(candidate => lexicon[lang]?.[candidate] || lexicon[lang]?.[candidate.toLowerCase()]);
    const local = localCandidate ? (lexicon[lang]?.[localCandidate] || lexicon[lang]?.[localCandidate.toLowerCase()]) : null;
    return local ? {meaning:local[0],pos:local[1],lemma:localCandidate,inflected:localCandidate !== text,source:'Lingua starter dictionary'} : null;
  }

  function grammarHint(text, lang, pos) {
    const lower = text.toLocaleLowerCase();
    if (lang === 'de' && /^[A-ZÄÖÜ]/u.test(text)) return 'German nouns are capitalized; check the article (der, die, das) when learning this word.';
    if (lang === 'fr' && /^(?:l’|l'|d’|d'|j’|j'|qu’|qu')/iu.test(text)) return 'This may contain a French elision: the apostrophe joins a shortened word to the following word.';
    if (lang === 'es' && /(?:ando|iendo)$/i.test(lower)) return 'This ending often marks a Spanish gerund (-ando / -iendo), used for an ongoing action.';
    if (lang === 'it' && /(?:ando|endo)$/i.test(lower)) return 'This ending often marks an Italian gerund (-ando / -endo), used for an ongoing action.';
    if (lang === 'zh' && /^(?:了|过|着)$/u.test(text)) return 'This is a grammatical particle. Its meaning depends strongly on the sentence and aspect.';
    if (lang === 'ja' && /^(?:は|が|を|に|で|へ|と|も|の|から|まで)$/u.test(text)) return 'Japanese particle: it marks the grammatical role or relationship of the surrounding words.';
    if (pos && /verb/i.test(pos)) return 'Verb form can change with tense, person, mood or politeness. Compare this form with its dictionary form.';
    return '';
  }

  async function enrich(token, lang, sentence='') {
    const raw = token.trim();
    if (!raw) return {text:raw,meaning:'',pos:'word',reading:'',lemma:raw,source:'',grammar:''};
    const local = lexicon[lang]?.[raw] || lexicon[lang]?.[raw.toLowerCase()];
    let out = {text:raw,meaning:local?.[0] || '',pos:local?.[1] || 'word',reading:local?.[2] || '',lemma:raw,source:local ? 'Lingua starter dictionary' : '',example:'',grammar:''};
    if (lang === 'zh') {
      if (!out.reading) out.reading = await getPinyin(raw);
      if (!out.meaning) { const d = await lookupWiktionary(raw,lang); if (d) out = {...out,...d}; }
    } else if (lang === 'ja') {
      const j = local ? null : await lookupJapanese(raw);
      if (j) out = {...out,...j,reading:j.reading || out.reading,meaning:out.meaning || j.meaning,source:j.source || out.source};
    } else {
      const d = local ? null : await lookupEuropean(raw,lang);
      if (d) out = {...out,...d,meaning:d.meaning || out.meaning};
    }
    out.grammar = grammarHint(raw,lang,out.pos);
    return out;
  }

  async function translate(text, lang, context='') {
    const key = 'tr:'+lang+':'+text+':'+context;
    if (cache[key]) return cache[key];
    const pair = (lang === 'zh' ? 'zh-CN' : lang) + '|en';
    const q = context ? `${text} — in this sentence: ${context}` : text;
    try {
      const data = await fetchJSON('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + encodeURIComponent(pair), 9000);
      const result = data.responseData?.translatedText;
      if (result && data.responseStatus === 200) { cache[key] = result; saveCache(); return result; }
    } catch (_) {}
    return '';
  }

  async function analyse(text, lang) {
    const parts = segment(text,lang);
    const words = parts.filter(p=>p.isWord);
    return {parts,wordCount:words.length,language:labels[lang] || lang};
  }

  root.LinguaEngine = {version:'2.0.0',segment,enrich,translate,analyse,locales,labels,lemmaCandidates,grammarHint,toHiragana,toKatakana};
})(typeof window !== 'undefined' ? window : globalThis);
