// ── State ──
let todos = JSON.parse(localStorage.getItem('todos') || 'null');
let currentFilter = 'all';
let selectedPriority = 'low';

if (!todos) {
  todos = [
    {
      id: Date.now() - 2000,
      title: "Do 50 pushups daily",
      desc: "Do in intervals of 5 pushups throughout the day",
      priority: "medium",
      done: false
    },
    {
      id: Date.now() - 1000,
      title: "Read 20 pages",
      desc: "Continue reading the book on your desk",
      priority: "low",
      done: false
    }
  ];
}

// ── Persist ──
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// ── Priority Selector ──
document.querySelectorAll('.priority-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.priority-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPriority = btn.dataset.priority;
  });
});

// ── Filter ──
function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.tab[data-filter="${filter}"]`).classList.add('active');
  render();
}

// ── Render ──
function render() {
  const list = document.getElementById('todo-list');
  const emptyMsg = document.getElementById('empty-msg');
  const countEl = document.getElementById('todo-count');

  // Filter
  let visible = todos;
  if (currentFilter === 'done')    visible = todos.filter(t =>  t.done);
  if (currentFilter === 'pending') visible = todos.filter(t => !t.done);

  list.innerHTML = '';

  if (visible.length === 0) {
    emptyMsg.style.display = 'block';
    countEl.textContent = '0 tasks';
    return;
  }

  emptyMsg.style.display = 'none';
  countEl.textContent = `${visible.length} task${visible.length !== 1 ? 's' : ''}`;

  visible.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');
    li.setAttribute('data-id', todo.id);
    li.setAttribute('data-priority', todo.priority || 'low');

    const badgeClass = `badge-${todo.priority || 'low'}`;
    const priorityLabel = (todo.priority || 'low').charAt(0).toUpperCase() + (todo.priority || 'low').slice(1);

    li.innerHTML = `
      <div class="todo-checkbox" onclick="toggleDone(${todo.id})" title="Mark complete">
        ${todo.done ? '✓' : ''}
      </div>
      <div class="todo-text">
        <div class="todo-title">${escapeHTML(todo.title)}</div>
        ${todo.desc ? `<div class="todo-desc">${escapeHTML(todo.desc)}</div>` : ''}
        <span class="priority-badge ${badgeClass}">${priorityLabel}</span>
      </div>
      <div class="todo-actions">
        <button class="delete-btn" onclick="deleteTodo(${todo.id})" title="Delete">🗑 Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// ── Add ──
function addTodo() {
  const titleInput = document.getElementById('todo-title');
  const descInput  = document.getElementById('todo-desc');

  const title = titleInput.value.trim();
  const desc  = descInput.value.trim();

  if (!title) {
    titleInput.focus();
    titleInput.style.borderColor = '#f87171';
    titleInput.style.boxShadow   = '0 0 0 3px rgba(248,113,113,0.2)';
    setTimeout(() => {
      titleInput.style.borderColor = '';
      titleInput.style.boxShadow   = '';
    }, 1600);
    return;
  }

  todos.unshift({ id: Date.now(), title, desc, priority: selectedPriority, done: false });

  titleInput.value = '';
  descInput.value  = '';
  saveTodos();
  render();

  // Pulse animation on add button
  const btn = document.getElementById('add-btn');
  btn.style.transform = 'scale(0.96)';
  setTimeout(() => { btn.style.transform = ''; }, 150);
}

// ── Delete ──
function deleteTodo(id) {
  const item = document.querySelector(`.todo-item[data-id="${id}"]`);
  if (item) {
    item.style.transition = 'opacity 0.2s, transform 0.2s';
    item.style.opacity    = '0';
    item.style.transform  = 'translateX(20px)';
    setTimeout(() => {
      todos = todos.filter(t => t.id !== id);
      saveTodos();
      render();
    }, 210);
  } else {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    render();
  }
}

// ── Toggle Done ──
function toggleDone(id) {
  todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveTodos();
  render();
}

// ── Sanitize ──
function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── Keyboard Shortcuts ──
document.getElementById('todo-title').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('todo-desc').focus();
  }
});

document.getElementById('todo-desc').addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.ctrlKey) addTodo();
});

// ── Init ──
render();
