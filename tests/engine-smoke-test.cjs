// Run with: node tests/engine-smoke-test.cjs
// Offline smoke tests; remote services are deliberately not required.
global.window = global;
global.localStorage = { getItem: () => '{}', setItem: () => {} };
require('../language-engine.js');
const assert = require('node:assert/strict');
const samples = {
  zh: '我喜欢学习中文', ja: '私は日本語を勉強しています。',
  fr: 'Je lis un livre.', de: 'Ich trinke heute Kaffee.',
  it: 'Oggi leggo un libro.', es: 'Me gusta aprender español.'
};
for (const [lang, sentence] of Object.entries(samples)) {
  const tokens = LinguaEngine.segment(sentence, lang);
  assert.ok(tokens.length > 0, `${lang} should produce segments`);
  assert.ok(tokens.some(t => t.isWord), `${lang} should produce word-like segments`);
  assert.equal(tokens.map(t => t.text).join(''), sentence, `${lang} should preserve every character`);
  console.log(`PASS ${lang}: ${tokens.filter(t => t.isWord).length} word-like segments`);
}
(async () => {
  assert.equal(LinguaEngine.version, '2.0.0');
  const zh = await LinguaEngine.enrich('你好', 'zh');
  assert.equal(zh.meaning, 'hello'); assert.equal(zh.reading, 'nǐ hǎo');
  assert.equal(LinguaEngine.toHiragana('ネコ'),'ねこ');
  assert.equal(LinguaEngine.toKatakana('ねこ'),'ネコ');
  assert.equal(LinguaEngine.toKatakana('とうきょう'),'トウキョウ');
  const ja = await LinguaEngine.enrich('猫', 'ja');
  assert.equal(ja.meaning, 'cat'); assert.equal(ja.reading, 'ねこ');
  const fr = await LinguaEngine.enrich('bonjour', 'fr'); assert.equal(fr.meaning, 'hello');
  const de = await LinguaEngine.enrich('Haus', 'de'); assert.equal(de.meaning, 'house');
  const it = await LinguaEngine.enrich('casa', 'it'); assert.equal(it.meaning, 'house; home');
  const es = await LinguaEngine.enrich('hola', 'es'); assert.equal(es.meaning, 'hello');
  assert.ok(LinguaEngine.lemmaCandidates('hablando','es').includes('hablar'));
  global.fetch = async () => { throw new Error('Offline test'); };
  assert.ok(LinguaEngine.lemmaCandidates('acheté','fr').includes('acheter'));
  assert.ok(LinguaEngine.lemmaCandidates('achetée','fr').includes('acheter'));
  const offlineAchete = await LinguaEngine.enrich('acheté','fr');
  assert.equal(offlineAchete.meaning,'to buy');
  assert.equal(offlineAchete.lemma,'acheter');
  assert.match(LinguaEngine.grammarHint('Kaffee','de','noun'),/capitalized/);

  // Mock online services to validate response parsing without depending on the network.
  global.fetch = async (url) => {
    if (String(url).includes('wiktionary.org')) {
      const term=decodeURIComponent(String(url).split('/').pop());
      if(term==='acheté')return {ok:true,json:async()=>({fr:[{partOfSpeech:'verb',definitions:[{definition:'past participle of acheter'}]}]})};
      if(term==='acheter')return {ok:true,json:async()=>({fr:[{partOfSpeech:'verb',definitions:[{definition:'To acquire something in exchange for money.'}]}]})};
      return {ok:true,json:async()=>({fr:[{partOfSpeech:'adverb',definitions:[{definition:'in a rapid manner',examples:[{text:'Il marche rapidement.'}]}]}]})};
    }
    if (String(url).includes('jisho.org')) return {ok:true,json:async()=>({data:[{japanese:[{word:'図書館',reading:'としょかん'}],senses:[{english_definitions:['library'],parts_of_speech:['Noun']}]}]})};
    if (String(url).includes('mymemory')) return {ok:true,json:async()=>({responseStatus:200,responseData:{translatedText:'I am reading.'}})};
    throw new Error('Unexpected test URL: '+url);
  };
  const onlineFr = await LinguaEngine.enrich('rapidement','fr');
  assert.equal(onlineFr.meaning,'in a rapid manner'); assert.equal(onlineFr.source,'Wiktionary');
  const onlineAchete = await LinguaEngine.enrich('acheté','fr');
  assert.equal(onlineAchete.meaning,'To acquire something in exchange for money.');
  assert.equal(onlineAchete.lemma,'acheter');
  const onlineJa = await LinguaEngine.enrich('図書館','ja');
  assert.equal(onlineJa.reading,'としょかん'); assert.equal(onlineJa.meaning,'library');
  assert.equal(await LinguaEngine.translate('Je lis.','fr','Je lis un livre.'),'I am reading.');
  console.log('PASS mocked online Wiktionary, Jisho, and contextual translation lookups');
  console.log('PASS offline starter dictionary lookups, morphology candidates, and grammar hints');
})().catch(err => { console.error(err); process.exitCode = 1; });
