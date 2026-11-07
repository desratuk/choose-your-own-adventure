import assert from 'node:assert/strict';
import story from '../../stories/the-last-broadcast/story';
import { choose, getPage, renderText, startState, visibleChoices } from '../../src/engine/engine';
import type { Difficulty } from '../../src/engine/types';
const count = (text: string) => text.split(/\s+/).filter(Boolean).length;
function run(difficulty: Difficulty, route: string, operation: string, changes: Record<string, number> = {}) {
  let state = startState(story, difficulty), id = story.start;
  const visited: string[] = [];
  let words = 0;
  while (true) {
    const page = getPage(story,id); visited.push(id); words += count(renderText(story,page,state).join(' '));
    if (page.ending) return {ending:id,power:state.power,pages:visited.length,words};
    const choices = visibleChoices(page,state);
    const selected = id === 'A12' ? choices.find(c=>c.to.startsWith(route))! : id === 'D20' ? choices.find(c=>c.to.startsWith(operation))! : choices[changes[id] ?? 0];
    assert(selected, `No selected choice ${id}`); state = choose(story,state,selected); id = selected.to;
  }
}
const routes = [];
for (const difficulty of ['easy','medium','hard'] as const) for(const r of ['B','C']) for(const o of ['F','G']) {
  const result=run(difficulty,r,o); assert.equal(result.ending,'E16'); assert.equal(result.pages,113);
  assert.equal(result.power,{easy:55,medium:35,hard:20}[difficulty]); routes.push({difficulty,route:r+o,...result});
}
for (const difficulty of ['medium','hard'] as const) {
  const result=run(difficulty,'B','F',{B04:1}); assert.equal(result.ending,difficulty==='medium'?'E16':'E15');
  routes.push({difficulty,route:'BF, one early correction',...result});
}
assert.equal(run('hard','C','G',{H14:1}).ending,'E14');
assert.equal(run('medium','C','G',{H14:1,J11:1}).ending,'E16');
assert.equal(run('hard','B','G',{J20:1}).ending,'E14');
const lengths=story.pages.map(p=>({id:p.id,words:count(p.text.map(t=>typeof t==='string'?t:t.text+' '+(t.else??'')).join(' '))}));
console.log(JSON.stringify({routes,words:lengths.reduce((n,p)=>n+p.words,0),min:Math.min(...lengths.map(p=>p.words)),max:Math.max(...lengths.map(p=>p.words)),under200:lengths.filter(p=>p.words<200)},null,2));
