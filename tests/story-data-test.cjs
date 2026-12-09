const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const match=html.match(/const STORIES=\[([\s\S]*?)\n\];/);
assert.ok(match,'Base story collection should be present');
const sandbox={Intl,window:{}};
vm.runInNewContext('const STORIES=['+match[1]+']; globalThis.baseStories=STORIES;',sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root,'story-library.js'),'utf8'),sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root,'legacy-story-expansions.js'),'utf8'),sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root,'mandarin-story-expansion.js'),'utf8'),sandbox);
sandbox.window.LinguaLegacyExpansion(sandbox.baseStories);
const stories=[...sandbox.baseStories,...sandbox.window.LinguaStoryLibrary,...sandbox.window.LinguaMandarinExpansion];
assert.equal(stories.length,78,'Expected 78 stories total');
for(const story of stories)assert.ok(story.sentences.length>=7,story.id+' should be a substantial story, not a micro-story');
const ids=stories.map(s=>s.id);
assert.equal(new Set(ids).size,ids.length,'Story IDs must be unique');
for(const base of sandbox.baseStories)assert.ok(base.sentences.length>=7,base.id+' prototype story should be expanded to at least seven sentences');
for(const lang of ['fr','de','it','es','zh','ja']){
 const items=stories.filter(s=>s.lang===lang);
 assert.equal(items.length,lang==='zh'?18:12,lang+' story count');
 assert.ok(items.some(s=>s.level==='A2'),lang+' should have A2 stories');
}
const extended=[...sandbox.window.LinguaStoryLibrary,...sandbox.window.LinguaMandarinExpansion];
assert.equal(extended.length,48,'Expected 48 stories in the extended library');
for(const story of extended){
 assert.ok(story.title&&story.subtitle&&story.sentences.length>=8,story.id+' should have at least eight sentences');
 for(const sentence of story.sentences){
  assert.ok(sentence.tr&&sentence.t.length>0,story.id+' sentence content');
  for(const token of sentence.t)assert.ok(Array.isArray(token)&&token.length>=3,story.id+' token structure');
 }
}
const average=extended.reduce((n,s)=>n+s.sentences.length,0)/extended.length;
assert.ok(average>=10,'Extended story average should be at least ten sentences');
const newest=extended.slice(-24);
assert.equal(newest.length,24,'Expected 24 new stories in v9 and v10');
for(const story of newest)assert.ok(story.sentences.length>=15,story.id+' should have at least fifteen sentences');
console.log('PASS 78 stories, 12 per language plus 18 Mandarin, all prototypes expanded, 24 new v9/v10 stories with >=15 sentences, translations, and token structure');
