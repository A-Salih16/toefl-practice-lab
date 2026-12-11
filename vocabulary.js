const storageKey = 'toefl-vocabulary-v1';

export const vocabularyButton = '<button data-vocabulary>Vocabulary</button>';

export function setupVocabulary() {
  const dialog = document.createElement('dialog');
  dialog.className = 'vocabulary-dialog';
  dialog.setAttribute('aria-labelledby', 'vocabulary-title');
  dialog.innerHTML = `
    <header><h2 id="vocabulary-title">Vocabulary</h2><button type="button" data-close>Close</button></header>
    <form>
      <label>Word or phrase<input name="word" maxlength="100" required placeholder="e.g. resilient"></label>
      <label>Meaning<textarea name="meaning" rows="2" maxlength="500" required placeholder="Write its meaning"></textarea></label>
      <div class="vocabulary-actions"><button class="primary" type="submit">Save word</button>
        <button type="button" data-cancel hidden>Cancel edit</button></div>
    </form>
    <p class="vocabulary-status subtle" role="status"></p>
    <ul class="vocabulary-list" aria-label="Saved words"></ul>`;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const word = form.elements.word;
  const meaning = form.elements.meaning;
  const status = dialog.querySelector('.vocabulary-status');
  const list = dialog.querySelector('.vocabulary-list');
  const save = form.querySelector('[type="submit"]');
  const cancel = dialog.querySelector('[data-cancel]');
  let editing = null;
  let notes = [];
  let selected = '';

  function readNotes() {
    const raw = localStorage.getItem(storageKey);
    const entries = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(entries) || entries.some(note => !note || typeof note.id !== 'string' ||
        typeof note.word !== 'string' || typeof note.meaning !== 'string')) {
      throw new Error('Saved vocabulary cannot be read.');
    }
    return entries;
  }

  function resetForm() {
    editing = null;
    form.reset();
    save.textContent = 'Save word';
    cancel.hidden = true;
  }

  function persist(entries) {
    localStorage.setItem(storageKey, JSON.stringify(entries));
    notes = entries;
    renderList();
  }

  function renderList() {
    list.replaceChildren();
    if (!notes.length) {
      const empty = document.createElement('li');
      empty.className = 'subtle';
      empty.textContent = 'No saved words yet.';
      list.append(empty);
      return;
    }
    for (const note of notes) {
      const row = document.createElement('li');
      const text = document.createElement('div');
      const title = document.createElement('strong');
      const definition = document.createElement('p');
      title.textContent = note.word;
      definition.textContent = note.meaning;
      text.append(title, definition);
      const actions = document.createElement('div');
      actions.className = 'vocabulary-actions';
      for (const [label, action] of [['Edit', () => {
        editing = note.id;
        word.value = note.word;
        meaning.value = note.meaning;
        save.textContent = 'Save changes';
        cancel.hidden = false;
        word.focus();
      }], ['Delete', () => {
        if (!confirm('Delete this saved word?')) return;
        try {
          persist(readNotes().filter(entry => entry.id !== note.id));
          if (editing === note.id) resetForm();
          status.textContent = 'Word deleted.';
        } catch (error) { status.textContent = error.message; }
      }]]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.setAttribute('aria-label', label + ' ' + note.word);
        button.addEventListener('click', action);
        actions.append(button);
      }
      row.append(text, actions);
      list.append(row);
    }
  }

  function selectedWord() {
    const selection = window.getSelection();
    const text = selection?.toString().trim() || '';
    return text.length <= 100 ? text : '';
  }

  document.addEventListener('pointerdown', event => {
    if (event.target.closest('[data-vocabulary]')) selected = selectedWord();
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('[data-vocabulary]')) return;
    resetForm();
    word.value = selected || selectedWord();
    selected = '';
    status.textContent = '';
    try {
      notes = readNotes();
      renderList();
    } catch (error) { status.textContent = error.message; }
    dialog.showModal();
    (word.value ? meaning : word).focus();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const term = word.value.trim();
    const definition = meaning.value.trim();
    if (!term || !definition) {
      status.textContent = 'Enter a word and its meaning.';
      return;
    }
    try {
      const entries = readNotes();
      const duplicate = entries.find(note => note.id !== editing && note.word.toLowerCase() === term.toLowerCase());
      if (duplicate) {
        status.textContent = 'This word is already saved. Use Edit to update it.';
        return;
      }
      const note = {id: editing || crypto.randomUUID(), word: term, meaning: definition};
      persist([note, ...entries.filter(entry => entry.id !== note.id)]);
      status.textContent = 'Word saved.';
      resetForm();
      word.focus();
    } catch (error) { status.textContent = error.message; }
  });
  cancel.addEventListener('click', resetForm);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
}
