import {hardPassages} from './hard-bank.js';

export const passages = [
  {"id":"tortoise-shells","topic":"Life sciences","title":"Tortoise Shells","level":"Advanced","text":"The shape of a tortoise's shell can affect how it reaches food. On is[lands] where vege[tation] grows clo[se] to t[he] ground, tor[toises] can fe[ed] without exte[nding] their ne[cks] very fa[r]. A dom[ed] shell can therefore enclose the body without getting in the way during feeding. In drier habitats, some tortoises must reach toward plants that grow well above the ground. A raised opening at the front of the shell gives the neck more room to move upward."},
  {"id":"kelp-forests","topic":"Life sciences","title":"Kelp Forests","level":"Advanced","text":"A kelp forest can disappear even when the water still provides enough light for the algae to grow. When pred[ators] such a[s] sea ot[ters] become sca[rce], sea urch[ins] can inc[rease] in num[ber] and con[sume] young ke[lp] before i[t] forms a canopy. Once an area becomes bare, adult kelp elsewhere may still release spores that drift into it. Yet the returning spores do little to restore the forest if the urchins continue to eat the young algae. Removing grazers can therefore matter as much as supplying new kelp."},
  {"id":"mimicry","topic":"Life sciences","title":"Warning Colors","level":"Challenge","text":"A warning pattern can protect an insect even when the insect itself poses no threat to a predator. A harm[less] species some[times] gains protec[tion] by resem[bling] a gen[uinely] dangerous spe[cies], but t[he] resemblance be[comes] less effec[tive] when imita[tors] greatly outnumber their models. A bird that repeatedly catches edible insects with the pattern has little reason to avoid it. In this way, the value of the resemblance depends on how often the predator encounters a genuine threat."},
  {"id":"desert-crusts","topic":"Life sciences","title":"Living Soil Crusts","level":"Challenge","text":"In some deserts, the apparently bare surface of the ground is held together by a thin living layer. Its micro[scopic] residents produ[ce] sticky mate[rials] that b[ind] loose par[ticles] together, reduc[ing] the likeli[hood] of ero[sion] during peri[ods] of hea[vy] rain. A single footprint may break the crust and expose loose sediment to wind. Because the organisms are active only when moisture is available, the damaged patch can take much longer to recover than its small size would suggest."},
  ...hardPassages
];

export const modes = {practice: 0, timed: 120, sprint: 90};

export function parsePassage(passage) {
  const parts = passage.text.split(/\[([a-z]+)\]/g);
  const blanks = [];
  for (let i = 1; i < parts.length; i += 2) {
    const prefix = parts[i - 1].match(/[a-z]+$/i)[0];
    blanks.push({prefix, ending: parts[i]});
  }
  return {parts, blanks};
}

export function scoreAttempt(passage, slots, answers) {
  const {blanks} = parsePassage(passage);
  return slots.map((index, i) => {
    const {prefix, ending} = blanks[index];
    const answer = answers[i] || '';
    return {index, prefix, ending, answer, correct: answer.toLowerCase() === ending};
  });
}
