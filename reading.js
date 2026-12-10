import {passages, modes, parsePassage, scoreAttempt} from './reading-bank.js';
import {tasks} from './practice-bank.js';
import {setupPractice, taskTime} from './practice.js';

const page = document.querySelector('#reading-app');
const controls = document.querySelector('#controls');
const hosted = document.body.dataset.hosted === 'true';
const hasArchive = document.body.dataset.archive !== 'false';
const historyKey = 'reading-lab-history-v1';
const draftKey = 'reading-lab-draft-v1';
const byId = new Map(passages.map(passage => [passage.id, passage]));
const modeNames = {practice: 'Untimed', timed: 'Timed', sprint: 'Timed'};
const archiveUrl = hosted ? 'http://127.0.0.1:8765/?archive=1' : '/?archive=1';
const archiveLabel = hosted ? 'Local test archive' : 'Test archive';
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

let draft = read(draftKey, null);
let view = 'home';
let section = 'Reading';
let hardSet = new URLSearchParams(location.search).get('set') === 'hard';
let result;
let history = hosted ? [] : read(historyKey, []);
const sections = ['Reading', 'Listening', 'Speaking', 'Writing'];
const practice = setupPractice({page, controls, navigation, hosted, escapeHtml});
const isHard = item => item.id.startsWith('hard-');
const expandedModules = new Set();

function saveDraft() {
  if (draft) localStorage.setItem(draftKey, JSON.stringify(draft));
  else localStorage.removeItem(draftKey);
}

function navigation() {
  controls.innerHTML = `${hasArchive ? `<details class="utility-menu">
      <summary>${archiveLabel}</summary><div class="menu-items"><a class="action" href="${archiveUrl}">Open 7 archived tests</a></div>
    </details>` : ''}
    <button data-action="history">History</button>`;
}

function moduleMarkup(title, entries) {
  const key = `${hardSet ? 'hard' : 'standard'}/${section}/${title}`;
  return `<details class="practice-module" data-module="${escapeHtml(key)}"${expandedModules.has(key) ? ' open' : ''}>
    <summary><span class="module-title">${escapeHtml(title)}</span>
      <span class="module-count">${entries.length} exercises</span></summary>
    <ul class="cards">${entries.map(({attribute, id, label, duration}) => `<li>
      <button class="card" ${attribute}="${escapeHtml(id)}"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(duration)}</span></button>
    </li>`).join('')}</ul></details>`;
}

function renderHome() {
  practice.stop();
  view = 'home';
  navigation();
  const resume = byId.get(draft?.passage);
  const setTasks = tasks.filter(task => isHard(task) === hardSet);
  const selectedTasks = setTasks.filter(task => task.section === section);
  const selectedPassages = passages.filter(passage => isHard(passage) === hardSet);
  const modules = new Map();
  if (section === 'Reading') modules.set('Complete the Words', selectedPassages.map(passage => ({
    attribute: 'data-passage', id: passage.id, label: passage.title, duration: '2:00'
  })));
  for (const task of selectedTasks) {
    if (!modules.has(task.title)) modules.set(task.title, []);
    modules.get(task.title).push({attribute: 'data-practice', id: task.id, label: task.topic, duration: taskTime(task)});
  }
  page.innerHTML = `<section class="home-head">
      <div class="practice-intro">
        <div><h1>TOEFL practice</h1><p>Timed exercises for Reading, Listening, Speaking and Writing.</p></div>
        <div class="practice-total"><strong>${setTasks.length + selectedPassages.length}</strong><span>exercises in this set</span></div>
      </div>
      <div class="practice-heading"><h2>Choose a section</h2>
        <details class="utility-menu set-picker">
          <summary>${hardSet ? 'Hard Set' : 'Standard'}</summary>
          <div class="menu-items" role="group" aria-label="Practice set">
            <button data-set="standard" aria-pressed="${!hardSet}">Standard</button>
            <button data-set="hard" aria-pressed="${hardSet}">Hard Set</button>
          </div>
        </details>
      </div>
      <div class="mode-picker" role="group" aria-label="TOEFL section">${sections.map(name => {
        const count = setTasks.filter(task => task.section === name).length + (name === 'Reading' ? selectedPassages.length : 0);
        return `<button data-section="${name}" aria-pressed="${section === name}"><strong>${name}</strong><span>${count} exercises</span></button>`;
      }).join('')}</div>
    </section>
    ${resume ? `<section class="resume"><div><strong>Continue your session</strong><p class="subtle">${resume.title}</p></div>
      <button class="primary" data-action="resume">Resume</button></section>` : ''}
    <section aria-labelledby="module-list-title"><h2 id="module-list-title" class="module-list-title">${section} modules</h2>
      ${Array.from(modules, ([title, entries]) => moduleMarkup(title, entries)).join('')}</section>`;
}

function begin(id, missed) {
  if (draft && !confirm('Replace your unfinished passage?')) return;
  const slots = missed ?? parsePassage(byId.get(id)).blanks.map((_, index) => index);
  const attemptMode = 'timed';
  draft = {id: crypto.randomUUID(), passage: id, slots, answers: slots.map(() => ''), mode: attemptMode,
    deadline: modes[attemptMode] ? Date.now() + modes[attemptMode] * 1000 : null};
  saveDraft();
  renderExercise();
}

function resume() {
  if (typeof draft.remainingMs === 'number') {
    draft.deadline = Date.now() + draft.remainingMs;
    delete draft.remainingMs;
    saveDraft();
  }
  renderExercise();
}

function saveAndExit() {
  if (draft.deadline !== null) {
    draft.remainingMs = Math.max(0, draft.deadline - Date.now());
    draft.deadline = null;
  }
  saveDraft();
  renderHome();
}

function renderExercise() {
  view = 'exercise';
  const passage = byId.get(draft.passage);
  const {parts, blanks} = parsePassage(passage);
  const active = new Map(draft.slots.map((index, slot) => [index, slot]));
  let paragraph = '';
  for (let index = 0; index < blanks.length; index++) {
    const visible = parts[index * 2], {prefix, ending} = blanks[index];
    if (!active.has(index)) {
      paragraph += escapeHtml(visible + ending);
      continue;
    }
    const slot = active.get(index);
    paragraph += escapeHtml(visible.slice(0, -prefix.length)) + `<span class="word">${prefix}<input class="blank"
      data-slot="${slot}" style="--letters:${ending.length}" aria-label="Blank ${index + 1}, ${prefix}, ${ending.length} missing letters"
      maxlength="${ending.length}" spellcheck="false" autocapitalize="none" autocomplete="off"
      value="${escapeHtml(draft.answers[slot])}" placeholder="${'–'.repeat(ending.length)}"></span>`;
  }
  paragraph += escapeHtml(parts.at(-1));
  controls.innerHTML = `<button data-action="save-exit">Save and exit</button>
    ${draft.deadline === null ? '' : '<div class="clock"><span>Time left</span><output id="reading-clock" aria-label="Time left" aria-live="off"></output></div>'}
    <button class="primary" data-action="submit">Submit answers</button>`;
  page.innerHTML = `<div class="task-meta"><strong>Reading · Complete the Words</strong><span class="subtle">${modeNames[draft.mode]}</span></div>
    <div class="task-heading"><h1>Complete the paragraph</h1><p>Type the missing letters in each word.</p></div>
    <section class="panel"><p class="paragraph">${paragraph}</p></section>
    <div class="actions task-actions"><span class="subtle" id="completion"></span></div>
    <progress id="word-progress" max="${draft.slots.length}" aria-label="Filled blanks"></progress>`;
  window.scrollTo(0, 0);
  updateProgress();
  tick();
}

function updateProgress() {
  const filled = draft.answers.filter((answer, slot) =>
    answer.length === page.querySelector(`[data-slot="${slot}"]`).maxLength).length;
  page.querySelector('#completion').textContent = `${filled}/${draft.slots.length} filled`;
  page.querySelector('#word-progress').value = filled;
}

function tick() {
  if (view !== 'exercise' || draft.deadline === null) return;
  const remaining = Math.max(0, Math.ceil((draft.deadline - Date.now()) / 1000));
  const clock = controls.querySelector('#reading-clock');
  clock.textContent = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  clock.parentElement.dataset.urgent = remaining < 15;
  if (!remaining) finish(true);
}

function finish(expired = false) {
  if (view !== 'exercise') return;
  const {id, passage, slots, answers, mode} = draft;
  const earned = scoreAttempt(byId.get(passage), slots, answers).filter(word => word.correct).length;
  const record = {id, passage, slots, answers, mode, expired, earned, finished: Date.now()};
  draft = null;
  saveDraft();
  renderResult(record, hosted ? 'Saving result…' : '');
  if (hosted) syncResult(record);
  else {
    history = [record, ...history].slice(0, 100);
    localStorage.setItem(historyKey, JSON.stringify(history));
  }
}

async function syncResult(record) {
  const status = page.querySelector('#save-status');
  try {
    const response = await fetch('/api/reading-attempts', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(record)});
    if (!response.ok) throw new Error('Could not save.');
    history = [await response.json(), ...history.filter(item => item.id !== record.id)];
    status.textContent = 'Result saved';
  } catch {
    status.innerHTML = 'Result could not be saved. <button data-action="save-result">Retry save</button>';
  }
}

function renderResult(record, message = '') {
  view = 'result';
  result = record;
  navigation();
  const passage = byId.get(record.passage);
  const review = scoreAttempt(passage, record.slots, record.answers);
  const misses = review.filter(word => !word.correct);
  const {parts} = parsePassage(passage);
  const complete = parts.map((part, index) => index % 2 ? '<strong>' + part + '</strong>' : escapeHtml(part)).join('');
  const setPassages = passages.filter(item => isHard(item) === isHard(passage));
  const next = setPassages[setPassages.indexOf(passage) + 1];
  page.innerHTML = `<p class="overline">Complete the Words · Results</p><h1>${passage.title}</h1>
    <div class="score">${record.earned}/${record.slots.length}</div>
    ${record.expired ? '<p class="subtle">Time finished. Your answers were submitted.</p>' : ''}
    <p id="save-status" role="status" class="subtle">${message}</p>
    <section class="panel"><h2>Completed paragraph</h2><p class="paragraph">${complete}</p>
    ${misses.length ? `<ul class="reviews">${misses.map(word => `<li>
      <span class="incorrect">${word.answer ? escapeHtml(word.prefix + word.answer) : 'Blank ' + (word.index + 1) + ' unanswered'}</span>
      <strong>${word.prefix}${word.ending}</strong></li>`).join('')}</ul>` : '<p>All answers correct.</p>'}
    <div class="actions task-actions">
      ${misses.length ? '<button data-action="retry">Retry missed words</button>' : ''}
      ${next ? `<button class="primary" data-passage="${next.id}">Next passage</button>` : '<button class="primary" data-action="home">Choose a passage</button>'}
    </div></section>`;
  window.scrollTo(0, 0);
}

async function renderHistory() {
  view = 'history';
  navigation();
  page.innerHTML = '<h1>History</h1><p role="status">Loading results…</p>';
  let taskHistory;
  try {
    const results = await Promise.all([hosted ? fetch('/api/reading-attempts', {cache: 'no-store'}).then(response => {
      if (!response.ok) throw new Error('Could not load results.');
      return response.json();
    }) : history, practice.getRecords()]);
    if (view !== 'history') return;
    [history, taskHistory] = results;
  } catch {
    if (view !== 'history') return;
    page.innerHTML = '<h1>History</h1><p class="alert">Could not load results.</p><button data-action="history">Retry</button>';
    return;
  }
  const items = [
    ...history.filter(record => byId.has(record.passage)).map(record => ({record, title: byId.get(record.passage).title,
      score: `${record.earned}/${record.slots.length}`, section: 'Reading', possible: record.slots.length})),
    ...taskHistory.flatMap(record => {
      const task = tasks.find(task => task.id === record.activity);
      return task ? [{record, title: task.topic, score: practice.summary(record), section: task.section,
        possible: task.questions?.length ?? 0}] : [];
    })
  ].sort((a, b) => b.record.finished - a.record.finished);
  const scored = items.filter(({record, possible}) => possible > 0 && Number.isFinite(record.earned));
  const correct = scored.reduce((total, item) => total + item.record.earned, 0);
  const possible = scored.reduce((total, item) => total + item.possible, 0);
  const accuracy = (earned, total) => `${Math.round(100 * earned / total)}%`;
  page.innerHTML = `<h1>Practice history</h1>${items.length ? `<div class="history-overview">
    <section class="panel"><strong>${items.length}</strong><span>Completed exercises</span></section>
    <section class="panel"><strong>${possible ? accuracy(correct, possible) : '—'}</strong>
      <span>${possible ? `${correct} of ${possible} scored answers correct` : 'Accuracy appears after a scored exercise'}</span></section>
    </div><section class="panel" aria-label="Practice attempts">
    ${items.map(({record, title, score, section, possible}) => `<div class="history-row"><div>
      <strong>${escapeHtml(title)}</strong>
      <p class="subtle">${section} · ${new Date(record.finished).toLocaleString()}</p>
    </div><div class="history-actions"><span class="history-score">${score}${possible && Number.isFinite(record.earned) ?
      ` <strong>${accuracy(record.earned, possible)}</strong>` : ''}</span>
      <button data-review="${escapeHtml(record.id)}">Review</button></div></div>`).join('')}</section>` :
    '<section class="panel"><p class="subtle">Completed exercises appear here.</p><button class="primary" data-action="home">Choose an exercise</button></section>'}`;
  page.onclick = event => {
    const id = event.target.closest('[data-review]')?.dataset.review;
    if (!id || view !== 'history') return;
    const entry = items.find(item => item.record.id === id).record;
    if (entry.activity) { view = 'drill-review'; practice.renderResult(entry); }
    else renderResult(entry);
  };
}

page.addEventListener('input', event => {
  const input = event.target;
  if (view !== 'exercise' || !input.matches('[data-slot]')) return;
  if (draft.deadline !== null && Date.now() >= draft.deadline) { finish(true); return; }
  input.value = input.value.replace(/[^a-z]/gi, '').slice(0, input.maxLength);
  draft.answers[Number(input.dataset.slot)] = input.value;
  saveDraft();
  updateProgress();
});

document.addEventListener('click', event => {
  for (const menu of document.querySelectorAll('.utility-menu[open]')) {
    if (!menu.contains(event.target)) menu.open = false;
  }
  const button = event.target.closest('button');
  if (!button) return;
  const {action, section: chosenSection, set: chosenSet, passage, practice: activity, drillAction} = button.dataset;
  if (button.id === 'home' || action === 'home' || drillAction === 'exit') {
    if (view === 'exercise') saveAndExit();
    else if (view === 'drill' && controls.querySelector('[data-drill-action="exit"]') && !confirm('Exit this exercise?')) return;
    else renderHome();
  }
  if (chosenSection) { section = chosenSection; renderHome(); }
  if (chosenSet) { hardSet = chosenSet === 'hard'; renderHome(); }
  if (passage) begin(passage);
  if (activity) { view = 'drill'; section = tasks.find(task => task.id === activity).section; practice.start(activity); }
  if (action === 'history') renderHistory();
  if (action === 'resume') resume();
  if (action === 'save-exit') saveAndExit();
  if (action === 'submit') finish(draft.deadline !== null && Date.now() >= draft.deadline);
  if (action === 'retry') begin(result.passage, scoreAttempt(byId.get(result.passage), result.slots, result.answers)
    .filter(word => !word.correct).map(word => word.index));
  if (action === 'save-result') syncResult(result);
});

page.addEventListener('toggle', event => {
  const module = event.target;
  const key = module.dataset?.module;
  if (!key || !module.isConnected) return;
  if (module.open) expandedModules.add(key);
  else expandedModules.delete(key);
}, true);

setInterval(tick, 200);
renderHome();
