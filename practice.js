import {tasks, practiceScore} from './practice-bank.js';
import {vocabularyButton} from './vocabulary.js';

const tasksById = new Map(tasks.map(task => [task.id, task]));
const historyKey = 'toefl-task-history-v1';
const prettyTime = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const wordCount = text => text.trim().split(/\s+/).filter(Boolean).length;
export function taskTime(task) {
  if (!task.items) return prettyTime(task.seconds);
  const durations = task.items.map(item => item.seconds);
  const min = Math.min(...durations), max = Math.max(...durations);
  return `${durations.length} prompts · ${min === max ? min : `${min}–${max}`}s each`;
}

export function setupPractice({page, controls, navigation, hosted, escapeHtml}) {
  let active, currentResult, stream, recorder, cue, cancelSpeech;
  let clockHandle;
  let playRequest = 0;
  let records = [];
  const recordings = new Map();

  function stop() {
    active = null;
    playRequest++;
    clearInterval(clockHandle);
    cancelSpeech?.();
    cancelSpeech = null;
    if (recorder?.state === 'recording') recorder.stop();
    recorder = null;
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
    if (cue && cue.state !== 'closed') cue.close().catch(() => {});
    cue = null;
  }

  function start(id) {
    stop();
    const task = tasksById.get(id);
    if (!task) return;
    const answers = task.kind === 'writing' ? '' : task.items ? task.items.map(() => false) :
      task.questions.map(() => task.kind === 'sentence' ? [] : null);
    active = {id: crypto.randomUUID(), task, answers, index: 0, deadline: null};
    if (!task.script && !task.items) active.deadline = Date.now() + task.seconds * 1000;
    renderTask();
  }

  function updateClock() {
    if (!active || active.deadline === null) return;
    const left = Math.max(0, Math.ceil((active.deadline - Date.now()) / 1000));
    const timer = controls.querySelector('output');
    timer.textContent = prettyTime(left);
    timer.parentElement.dataset.urgent = left < 15;
    if (left) return;
    clearInterval(clockHandle);
    if (active.task.items) endRecording();
    else finish(true);
  }

  function renderTask() {
    const {task, index, deadline, answers} = active;
    const listening = task.section === 'Listening' && deadline === null;
    const speaking = !!task.items;
    const hint = speaking ? `Prompt ${index + 1} of ${task.items.length} · ${task.items[index].seconds}s to respond` :
      listening ? `${taskTime(task)} after the audio` : '';
    const clock = deadline === null ? '' : '<div class="clock"><span>Time left</span><output aria-label="Time left" aria-live="off"></output></div>';
    controls.innerHTML = vocabularyButton + '<button data-drill-action="exit">Exit</button>' + clock +
      (listening || speaking ? '' : '<button class="primary" data-drill-action="submit">Submit</button>');
    page.innerHTML = `<div class="task-heading"><p class="overline">${task.section} · ${escapeHtml(task.title)}</p><h1>${escapeHtml(task.topic)}</h1>
      ${task.kind === 'writing' ? '' : `<p>${escapeHtml(task.prompt)}</p>`}${hint ? `<p class="subtle">${hint}</p>` : ''}</div>
      ${listening || speaking ? `<section class="panel prompt-pane task-panel"><div id="media-status" role="status"></div>
        <button class="primary" data-drill-action="${speaking ? 'record' : 'play'}">${speaking ? 'Play prompt and record' : 'Play audio'}</button>
        ${speaking ? '<button data-drill-action="end-recording" hidden>Finish response</button>' : ''}</section>` : responseMarkup(task, answers)}`;
    if (!speaking || deadline === null) window.scrollTo(0, 0);
    clearInterval(clockHandle);
    if (deadline !== null) {
      updateClock();
      if (active?.deadline === deadline) clockHandle = setInterval(updateClock, 150);
    }
  }

  function responseMarkup(task, answers) {
    if (task.kind === 'writing') return writingMarkup(task, answers);
    if (task.kind === 'sentence') return sentenceMarkup(task, answers);
    const choices = choiceMarkup(task, answers);
    if (!task.passage) return choices;
    return `<div class="task-columns"><article class="panel prompt-pane prose exercise-passage">${escapeHtml(task.passage)}</article>
      <div class="question-pane">${choices}</div></div>`;
  }

  function choiceMarkup(task, answers) {
    return task.questions.map((question, index) => `<fieldset class="panel options"><legend>${escapeHtml(question.text)}</legend>
      ${question.options.map((option, choice) => `<label><input type="radio" name="answer-${index}" data-choice="${index}"
        value="${choice}"${answers[index] === choice ? ' checked' : ''}> ${escapeHtml(option)}</label>`).join('')}</fieldset>`).join('');
  }

  function sentenceMarkup(task, answers) {
    return task.questions.map((question, index) => `<section class="panel task-panel"><h2>${escapeHtml(question.text)}</h2>
      <div class="token-row" aria-label="Word bank">${question.tokens.map((token, tokenIndex) =>
        `<button data-sentence="${index}" data-token="${tokenIndex}"${answers[index].includes(tokenIndex) ? ' disabled' : ''}>${escapeHtml(token)}</button>`).join('')}</div>
      <div class="token-row answer-line" aria-label="Your sentence">${answers[index].map((token, position) =>
        `<button data-sentence="${index}" data-delete-token="${position}" aria-label="Remove ${escapeHtml(question.tokens[token])}">${escapeHtml(question.tokens[token])}</button>`).join('') ||
        '<span class="subtle">Choose words to build your sentence.</span>'}</div></section>`).join('');
  }

  function writingMarkup(task, text) {
    return `<div class="task-columns"><section class="panel prompt-pane"><p>${escapeHtml(task.prompt)}</p>
      <ul>${task.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>
      <section class="panel">
      <label for="practice-writing"><strong>Your response</strong></label>
      <textarea id="practice-writing" maxlength="16000" spellcheck="false" rows="11">${escapeHtml(text)}</textarea>
      <p id="practice-words" class="subtle">${wordCount(text)} words</p></section></div>`;
  }

  async function play(id, script) {
    const controller = new AbortController();
    cancelSpeech = () => controller.abort();
    try {
      const audio = new Audio(new URL(`./kokoro-audio/${id}.mp3`, import.meta.url).href);
      const played = await new Promise(resolve => {
        controller.signal.addEventListener('abort', () => {
          audio.pause();
          resolve(false);
        }, {once: true});
        audio.onended = () => resolve(true);
        audio.onerror = () => resolve(false);
        audio.play().catch(() => resolve(false));
      });
      if (played || controller.signal.aborted) return;
      const synth = window.speechSynthesis;
      if (!synth || !window.SpeechSynthesisUtterance) throw new Error('Speech is unavailable.');
      controller.signal.addEventListener('abort', () => synth.cancel(), {once: true});
      const lines = Array.isArray(script) ? script : [script];
      const voices = synth.getVoices().filter(voice => voice.localService && voice.lang.startsWith('en'));
      for (const [index, line] of lines.entries()) {
        if (controller.signal.aborted) return;
        const utterance = new SpeechSynthesisUtterance(line);
        utterance.lang = 'en-US';
        if (voices.length) utterance.voice = voices[index % voices.length];
        await new Promise((resolve, reject) => {
          controller.signal.addEventListener('abort', resolve, {once: true});
          utterance.onend = resolve;
          utterance.onerror = () => reject(new Error('Audio could not play.'));
          synth.speak(utterance);
        });
      }
    } finally {
      if (!controller.signal.aborted) cancelSpeech = null;
    }
  }

  async function playListening(button) {
    const attempt = active;
    const status = page.querySelector('#media-status');
    button.disabled = true;
    status.textContent = 'Playing audio…';
    try {
      await play(attempt.task.id, attempt.task.script);
      if (active !== attempt) return;
      startListeningQuestions();
    } catch {
      if (active !== attempt) return;
      showTextPrompt(status, attempt.task.script, 'start-questions', 'Start questions');
      button.disabled = false;
    }
  }

  function startListeningQuestions() {
    active.deadline = Date.now() + active.task.seconds * 1000;
    renderTask();
  }

  function showTextPrompt(status, script, action, label) {
    const text = Array.isArray(script) ? script.join('\n\n') : script;
    status.innerHTML = `<p>Audio could not play.</p><details><summary>Read prompt</summary>
      <p class="prose">${escapeHtml(text)}</p><button data-drill-action="${action}">${label}</button></details>`;
  }

  async function playCue() {
    if (cue?.state !== 'running') return;
    const oscillator = cue.createOscillator();
    const gain = cue.createGain();
    oscillator.frequency.value = 850;
    gain.gain.value = 0.10;
    oscillator.connect(gain).connect(cue.destination);
    const played = new Promise(resolve => { oscillator.onended = resolve; });
    oscillator.start();
    oscillator.stop(cue.currentTime + .10);
    await Promise.race([played, new Promise(resolve => setTimeout(resolve, 180))]);
    oscillator.disconnect();
    gain.disconnect();
  }

  async function startRecording(button, readPrompt = false) {
    const attempt = active;
    const request = ++playRequest;
    const item = attempt.task.items[attempt.index];
    const status = page.querySelector('#media-status');
    button.disabled = true;
    status.textContent = 'Waiting for microphone…';
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        throw new Error('Microphone recording is unavailable in this browser.');
      }
      if (!cue && window.AudioContext) {
        try { cue = new AudioContext(); cue.resume().catch(() => {}); } catch { cue = null; }
      }
      if (!stream) {
        const microphone = await navigator.mediaDevices.getUserMedia({audio: true});
        if (active !== attempt || request !== playRequest) {
          microphone.getTracks().forEach(track => track.stop());
          return;
        }
        stream = microphone;
      }
      if (!readPrompt) {
        status.textContent = 'Listen to the prompt.';
        try {
          await play(item.audio, item.text);
        } catch {
          if (active !== attempt || request !== playRequest) return;
          showTextPrompt(status, item.text, 'record-text', 'Start recording');
          button.disabled = false;
          return;
        }
      }
      if (active !== attempt || request !== playRequest) return;
      await playCue();
      if (active !== attempt || request !== playRequest) return;
      const current = new MediaRecorder(stream);
      const chunks = [];
      recorder = current;
      current.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      current.onstart = () => {
        if (active !== attempt || recorder !== current) return;
        attempt.deadline = Date.now() + item.seconds * 1000;
        renderTask();
        page.querySelector('#media-status').textContent = 'Recording…';
        page.querySelector('[data-drill-action="record"]').hidden = true;
        page.querySelector('[data-drill-action="end-recording"]').hidden = false;
      };
      current.onerror = () => {
        if (active !== attempt || recorder !== current) return;
        recorder = null;
        attempt.deadline = null;
        renderTask();
        page.querySelector('#media-status').textContent = 'Could not record. Try the prompt again.';
      };
      current.onstop = () => {
        if (active !== attempt || recorder !== current) return;
        recorder = null;
        const blob = new Blob(chunks, {type: current.mimeType || 'audio/webm'});
        if (!blob.size) {
          attempt.deadline = null;
          renderTask();
          page.querySelector('#media-status').textContent = 'No recording was captured. Try the prompt again.';
          return;
        }
        const clips = recordings.get(attempt.id) ?? [];
        clips[attempt.index] = URL.createObjectURL(blob);
        recordings.set(attempt.id, clips);
        attempt.answers[attempt.index] = true;
        attempt.index++;
        attempt.deadline = null;
        if (attempt.index === attempt.task.items.length) finish(false);
        else renderTask();
      };
      current.start();
    } catch (error) {
      if (active !== attempt || request !== playRequest) return;
      status.textContent = error.name === 'NotAllowedError' ? 'Allow microphone access and try again.' : error.message;
      button.disabled = false;
    }
  }

  function endRecording() {
    clearInterval(clockHandle);
    const button = page.querySelector('[data-drill-action="end-recording"]');
    if (button) button.disabled = true;
    if (recorder?.state === 'recording') recorder.stop();
  }

  function finish(expired) {
    if (!active) return;
    const {task, id, answers} = active;
    const result = {id, activity: task.id, answers, expired, finished: Date.now(), earned: practiceScore(task, answers)};
    stop();
    renderResult(result, hosted ? 'Saving result…' : '');
    saveResult(result);
  }

  async function getRecords() {
    if (hosted) {
      const response = await fetch('/api/practice-attempts', {cache: 'no-store'});
      if (!response.ok) throw new Error('Could not load results.');
      records = await response.json();
    } else {
      try { records = JSON.parse(localStorage.getItem(historyKey)) ?? []; } catch { records = []; }
    }
    return records;
  }

  async function saveResult(result) {
    const status = page.querySelector('#drill-save-status');
    try {
      if (hosted) {
        const response = await fetch('/api/practice-attempts', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(result)});
        if (!response.ok) throw new Error('Could not save.');
      } else {
        const list = await getRecords();
        localStorage.setItem(historyKey, JSON.stringify([result, ...list.filter(item => item.id !== result.id)].slice(0, 100)));
      }
      status.textContent = 'Result saved';
    } catch {
      status.innerHTML = 'Result could not be saved. <button data-drill-action="save">Retry save</button>';
    }
  }

  function summary(result) {
    const task = tasksById.get(result.activity);
    if (task.kind === 'speaking') return `${result.answers.filter(Boolean).length}/${task.items.length} recorded`;
    if (task.kind === 'writing') return `${wordCount(result.answers)} words`;
    return `${result.earned}/${task.questions.length}`;
  }

  function renderResult(result, message = '') {
    currentResult = result;
    navigation();
    const task = tasksById.get(result.activity);
    const {answers} = result;
    let review;
    if (task.items) {
      review = task.items.map((item, index) => {
        const clip = recordings.get(result.id)?.[index];
        return `<section class="panel task-panel"><h2>Prompt ${index + 1}</h2><p>${escapeHtml(item.text)}</p>
          ${clip ?
          `<audio controls src="${clip}"></audio><p><a download="response-${index + 1}" href="${clip}">Download recording</a></p>` : ''}</section>`;
      }).join('');
    } else if (task.kind === 'writing') {
      review = `<section class="panel prose"><p>${escapeHtml(task.prompt)}</p><h2>Your response</h2><p>${escapeHtml(answers) || 'No response submitted.'}</p></section>
        ${task.checklist ? `<section class="panel task-panel"><h2>Review your draft</h2><ul>${task.checklist.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>` : ''}`;
    } else {
      const questions = task.questions.map((item, index) => {
        const answer = answers[index];
        const yourAnswer = task.kind === 'choice' ? item.options[answer] : answer.map(token => item.tokens[token]).join(' ');
        const key = task.kind === 'choice' ? item.options[item.key] : item.order.map(token => item.tokens[token]).join(' ');
        return `<li><strong>${escapeHtml(item.text)}</strong><p>Your answer · ${escapeHtml(yourAnswer || 'Unanswered')}</p><p>${task.kind === 'sentence' ? 'Sample answer' : 'Correct answer'} · ${escapeHtml(key)}</p>${item.why ? `<p class="subtle">${escapeHtml(item.why)}</p>` : ''}</li>`;
      }).join('');
      const context = Array.isArray(task.script) ? task.script.join('\n\n') : task.script || task.passage;
      review = `<section class="panel"><ol class="practice-review">${questions}</ol>
        ${context ? `<details><summary>${task.script ? 'Transcript' : 'Passage'}</summary><p class="prose">${escapeHtml(context)}</p></details>` : ''}</section>`;
    }
    page.innerHTML = `<p class="overline">${task.section} · Results</p><h1>${escapeHtml(task.topic)}</h1><p class="score">${summary(result)}</p>
      ${result.expired ? '<p class="subtle">Time finished. Your work was submitted.</p>' : ''}
      <p id="drill-save-status" class="subtle" role="status">${message}</p>${review}
      <div class="actions task-actions"><button class="primary" data-practice="${task.id}">Practice again</button></div>`;
    window.scrollTo(0, 0);
  }

  page.addEventListener('input', event => {
    if (!active || (active.deadline !== null && Date.now() >= active.deadline)) return;
    const input = event.target;
    if (input.id === 'practice-writing') {
      active.answers = input.value;
      page.querySelector('#practice-words').textContent = `${wordCount(input.value)} words`;
    }
    if ('choice' in input.dataset) active.answers[Number(input.dataset.choice)] = Number(input.value);
  });

  function handleExerciseClick(event) {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const {drillAction, sentence, token, deleteToken} = button.dataset;
    if (drillAction === 'save') { saveResult(currentResult); return; }
    if (!active) return;
    if (drillAction === 'play') playListening(button);
    if (drillAction === 'start-questions') startListeningQuestions();
    if (drillAction === 'record') startRecording(button);
    if (drillAction === 'record-text') startRecording(button, true);
    if (drillAction === 'end-recording') endRecording();
    if (drillAction === 'submit') finish(Date.now() >= active.deadline);
    if (sentence === undefined || Date.now() >= active.deadline) return;
    const selected = active.answers[Number(sentence)];
    if (deleteToken !== undefined) selected.splice(Number(deleteToken), 1);
    else if (selected.length < active.task.questions[Number(sentence)].order.length) selected.push(Number(token));
    const field = button.closest('.task-panel');
    const template = document.createElement('template');
    template.innerHTML = sentenceMarkup(active.task, active.answers);
    field.replaceWith(template.content.children[Number(sentence)]);
    page.querySelectorAll('.task-panel')[Number(sentence)].querySelector('button:not(:disabled)')?.focus();
  }

  page.addEventListener('click', handleExerciseClick);
  controls.addEventListener('click', handleExerciseClick);

  return {start, stop, getRecords, renderResult, summary};
}
