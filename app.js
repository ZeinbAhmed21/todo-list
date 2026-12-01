(function () {
  'use strict';

  var STORAGE_KEY = 'tasks.v1';
  var THEME_KEY = 'theme.v1';
  var THEMES = ['rose', 'lilac', 'peach', 'mint'];
  var FILTERS = ['all', 'active', 'done'];

  var els = {
    form: document.getElementById('new-form'),
    input: document.getElementById('new-input'),
    list: document.getElementById('list'),
    empty: document.getElementById('empty'),
    summary: document.getElementById('summary'),
    clearDone: document.getElementById('clear-done'),
    today: document.getElementById('today'),
    countAll: document.getElementById('count-all'),
    countActive: document.getElementById('count-active'),
    countDone: document.getElementById('count-done'),
    tabs: Array.prototype.slice.call(document.querySelectorAll('.filters__tab')),
    themeBtn: document.getElementById('theme-btn')
  };

  var state = {
    tasks: load(),
    filter: 'all'
  };

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (t) {
        return t && typeof t.text === 'string';
      }).map(function (t) {
        return {
          id: String(t.id || uid()),
          text: t.text,
          done: Boolean(t.done),
          created: Number(t.created) || Date.now()
        };
      });
    } catch (err) {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
    } catch (err) {
      /* storage full or blocked: the app still works for this session */
    }
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function visibleTasks() {
    if (state.filter === 'active') return state.tasks.filter(function (t) { return !t.done; });
    if (state.filter === 'done') return state.tasks.filter(function (t) { return t.done; });
    return state.tasks;
  }

  function counts() {
    var done = state.tasks.filter(function (t) { return t.done; }).length;
    return { all: state.tasks.length, done: done, active: state.tasks.length - done };
  }

  function plural(n, word) {
    return n + ' ' + word + (n === 1 ? '' : 's');
  }

  function render() {
    var shown = visibleTasks();
    var c = counts();

    els.list.textContent = '';
    shown.forEach(function (task) {
      els.list.appendChild(itemFor(task));
    });

    els.countAll.textContent = c.all;
    els.countActive.textContent = c.active;
    els.countDone.textContent = c.done;

    els.summary.textContent = c.all === 0
      ? 'No tasks yet'
      : plural(c.active, 'task') + ' left · ' + c.done + ' done';

    els.clearDone.disabled = c.done === 0;

    if (shown.length === 0) {
      els.empty.hidden = false;
      els.empty.lastChild.textContent = state.filter === 'done'
        ? ' Nothing completed yet.'
        : state.filter === 'active'
          ? ' Nothing active. Enjoy the quiet.'
          : ' Nothing here yet. Add your first task above.';
    } else {
      els.empty.hidden = true;
    }

    els.tabs.forEach(function (tab) {
      tab.classList.toggle('is-active', tab.dataset.filter === state.filter);
      tab.setAttribute('aria-selected', tab.dataset.filter === state.filter ? 'true' : 'false');
    });
  }

  function itemFor(task) {
    var li = document.createElement('li');
    li.className = 'item' + (task.done ? ' is-done' : '');
    li.dataset.id = task.id;

    var check = document.createElement('button');
    check.type = 'button';
    check.className = 'item__check';
    check.setAttribute('role', 'checkbox');
    check.setAttribute('aria-checked', task.done ? 'true' : 'false');
    check.setAttribute('aria-label', task.done ? 'Mark as not done' : 'Mark as done');
    check.textContent = task.done ? '♥' : '♡';
    check.addEventListener('click', function () { toggle(task.id); });

    var text = document.createElement('button');
    text.type = 'button';
    text.className = 'item__text';
    text.textContent = task.text;
    text.title = 'Click to edit';
    text.addEventListener('click', function () { startEdit(li, task); });

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'item__del';
    del.setAttribute('aria-label', 'Delete task');
    del.textContent = '×';
    del.addEventListener('click', function () { remove(task.id); });

    li.appendChild(check);
    li.appendChild(text);
    li.appendChild(del);
    return li;
  }

  function startEdit(li, task) {
    var text = li.querySelector('.item__text');
    if (!text) return;

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'item__edit';
    input.value = task.text;
    input.maxLength = 200;
    input.setAttribute('aria-label', 'Edit task');

    li.replaceChild(input, text);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);

    var finished = false;

    function commit(save_) {
      if (finished) return;
      finished = true;
      var next = input.value.trim();
      if (save_ && next && next !== task.text) {
        task.text = next;
        persistAndRender();
      } else {
        render();
      }
    }

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); commit(true); }
      if (e.key === 'Escape') { e.preventDefault(); commit(false); }
    });
    input.addEventListener('blur', function () { commit(true); });
  }

  function persistAndRender() {
    save();
    render();
  }

  function add(text) {
    var clean = text.trim().replace(/\s+/g, ' ');
    if (!clean) return;
    state.tasks.unshift({ id: uid(), text: clean.slice(0, 200), done: false, created: Date.now() });
    if (state.filter === 'done') state.filter = 'all';
    persistAndRender();
  }

  function toggle(id) {
    state.tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; });
    persistAndRender();
  }

  function remove(id) {
    state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
    persistAndRender();
  }

  function clearDone() {
    state.tasks = state.tasks.filter(function (t) { return !t.done; });
    persistAndRender();
  }

  function readTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      return THEMES.indexOf(saved) >= 0 ? saved : 'rose';
    } catch (err) {
      return 'rose';
    }
  }

  function applyTheme(name) {
    if (name === 'rose') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', name);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var soft = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
      if (soft) meta.setAttribute('content', soft);
    }
  }

  function nextTheme() {
    var current = readTheme();
    var next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {
      /* private mode: the theme just won't stick */
    }
    if (els.themeBtn) {
      els.themeBtn.setAttribute('aria-label', 'Change colors (now ' + next + ')');
      els.themeBtn.title = 'Colors: ' + next;
    }
  }

  applyTheme(readTheme());

  if (els.themeBtn) {
    els.themeBtn.addEventListener('click', nextTheme);
  }

  els.form.addEventListener('submit', function (e) {
    e.preventDefault();
    add(els.input.value);
    els.input.value = '';
    els.input.focus();
  });

  els.clearDone.addEventListener('click', clearDone);

  els.tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.filter = tab.dataset.filter;
      render();
    });
  });

  try {
    els.today.textContent = new Date().toLocaleDateString(undefined, {
      weekday: 'long', month: 'long', day: 'numeric'
    });
  } catch (err) {
    els.today.textContent = '';
  }

  render();
})();
