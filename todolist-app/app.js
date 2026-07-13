// TodoList App - app.js

// ─── Global State ────────────────────────────────────────────────────────────

const state = {
  todos: [],    // array of all todo items
  filter: 'all' // active filter: 'all' | 'active' | 'completed'
};

// ─── localStorage Persistence ─────────────────────────────────────────────────

const STORAGE_KEY = 'kiro_todos';

/**
 * Load todos from localStorage into state.todos.
 * Falls back to an empty array if storage is disabled or data is corrupted.
 */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state.todos = raw ? JSON.parse(raw) : [];
  } catch (e) {
    state.todos = [];
  }
}

/**
 * Save current state.todos to localStorage.
 * Silently fails if storage is unavailable or full.
 */
function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  } catch (e) {
    // silently fail (e.g. storage full or disabled)
  }
}

// ─── Warning Display ──────────────────────────────────────────────────────────

/** @type {number|null} Timer id for the auto-hide timeout */
let warningTimer = null;

/**
 * Display a temporary validation warning message.
 * Automatically hides after 2 seconds.
 * @param {string} msg - The message to display
 */
function showWarning(msg) {
  const el = document.getElementById('warning-msg');
  if (!el) return;

  // Clear any pending hide timer so overlapping calls reset the countdown
  if (warningTimer !== null) {
    clearTimeout(warningTimer);
    warningTimer = null;
  }

  el.textContent = msg;
  el.classList.add('visible');

  warningTimer = setTimeout(() => {
    el.classList.remove('visible');
    el.textContent = '';
    warningTimer = null;
  }, 2000);
}

// ─── CRUD Functions ───────────────────────────────────────────────────────────

/**
 * Add a new todo item to state after validating input.
 * @param {string} text - The raw input text from the user
 */
function addTodo(text) {
  const trimmed = text.trim();

  // Validation: empty or whitespace only
  if (trimmed.length === 0) {
    showWarning('Tugas tidak boleh kosong');
    return;
  }

  // Validation: too short (< 3 characters after trim)
  if (trimmed.length < 3) {
    showWarning('Tugas minimal 3 karakter');
    return;
  }

  // Validation: too long (> 50 characters after trim)
  if (trimmed.length > 50) {
    showWarning('Tugas maksimal 50 karakter');
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: trimmed,
    completed: false,
    createdAt: new Date().toISOString()
  };

  state.todos.push(newTodo);
  saveToStorage();
  render();
}

/**
 * Toggle the completed status of a todo item by id.
 * @param {number} id - The id of the todo to toggle
 */
function toggleTodo(id) {
  const todo = state.todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveToStorage();
    render();
  }
}

/**
 * Remove a todo item from state by id.
 * @param {number} id - The id of the todo to delete
 */
function deleteTodo(id) {
  state.todos = state.todos.filter(t => t.id !== id);
  saveToStorage();
  render();
}

/**
 * Remove all completed todo items from state.
 */
function clearCompleted() {
  state.todos = state.todos.filter(t => !t.completed);
  saveToStorage();
  render();
}

// ─── Filter & Counter ─────────────────────────────────────────────────────────

/**
 * Set the active filter and update the filter button active state.
 * Triggers render() to refresh the visible todo list.
 * @param {'all'|'active'|'completed'} filter - The filter value to apply
 */
function setFilter(filter) {
  state.filter = filter;

  // Update active class on filter buttons (Property 9: exactly one active button)
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.filter === filter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  render();
}

/**
 * Return the subset of state.todos matching the current state.filter.
 * Never modifies state.todos — read-only view (Property 12).
 * @returns {Array} Filtered array of todo items
 */
function getFilteredTodos() {
  switch (state.filter) {
    case 'active':
      return state.todos.filter(t => !t.completed);
    case 'completed':
      return state.todos.filter(t => t.completed);
    case 'all':
    default:
      return state.todos;
  }
}

/**
 * Update the #todo-counter element to show the number of active (not completed) items.
 * Format: "X tugas tersisa" (Property 6: always reflects exact active count).
 */
function updateCounter() {
  const activeCount = state.todos.filter(t => !t.completed).length;
  const counterEl = document.getElementById('todo-counter');
  if (counterEl) {
    counterEl.textContent = `${activeCount} tugas tersisa`;
  }
}

// ─── Render ───────────────────────────────────────────────────────────────────

/**
 * Format an ISO 8601 date string into a human-readable local date+time.
 * Example: "8 Jul 2026, 10:30"
 * @param {string} isoString - ISO 8601 timestamp
 * @returns {string} Formatted date string
 */
function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Generate an HTML string for a single todo item.
 * @param {{ id: number, text: string, completed: boolean, createdAt: string }} todo
 * @returns {string} HTML string for a <li> element
 */
function renderTodoItem(todo) {
  const completedClass = todo.completed ? ' completed' : '';
  const checkedAttr = todo.completed ? ' checked' : '';
  const formattedDate = formatDate(todo.createdAt);

  // Escape text to prevent XSS
  const escapedText = todo.text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  return `<li class="todo-item${completedClass}" data-id="${todo.id}">
  <input type="checkbox" class="todo-checkbox" data-id="${todo.id}"${checkedAttr} aria-label="Tandai selesai: ${escapedText}" />
  <span class="todo-text-block">
    <span class="todo-text${completedClass}">${escapedText}</span>
    <span class="todo-date">${formattedDate}</span>
  </span>
  <button class="delete-btn" data-id="${todo.id}" aria-label="Hapus: ${escapedText}">✕</button>
</li>`;
}

/**
 * Re-render the entire todo list from state and update all derived UI.
 * - Calls getFilteredTodos() for the current view
 * - Builds and injects HTML into #todo-list
 * - Shows/hides #empty-state based on filtered result (Property 11)
 * - Calls updateCounter() (Property 6)
 * - Disables #clear-completed-btn when no completed items exist (Property 10)
 */
function render() {
  const filtered = getFilteredTodos();
  const listEl = document.getElementById('todo-list');
  const emptyStateEl = document.getElementById('empty-state');
  const clearBtn = document.getElementById('clear-completed-btn');

  // Render todo items
  if (listEl) {
    listEl.innerHTML = filtered.map(renderTodoItem).join('');
  }

  // Empty state visibility (Property 11)
  if (emptyStateEl) {
    emptyStateEl.style.display = filtered.length === 0 ? 'block' : 'none';
  }

  // Update active-items counter (Property 6)
  updateCounter();

  // Disable clear-completed button when no completed items exist (Property 10)
  if (clearBtn) {
    const hasCompleted = state.todos.some(t => t.completed);
    clearBtn.disabled = !hasCompleted;
  }
}

// ─── Initialisation ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  render();

  // ─── 1. Tombol Tambah (#add-btn) ──────────────────────────────────────────
  const addBtn = document.getElementById('add-btn');
  const todoInput = document.getElementById('todo-input');

  function handleAddTodo() {
    const text = todoInput.value;
    const countBefore = state.todos.length;
    addTodo(text);
    // Clear input only when addTodo succeeded (a new item was added)
    if (state.todos.length > countBefore) {
      todoInput.value = '';
    }
  }

  if (addBtn) {
    addBtn.addEventListener('click', handleAddTodo);
  }

  // ─── 2. Enter key pada #todo-input ───────────────────────────────────────
  if (todoInput) {
    todoInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        handleAddTodo();
      }
    });
  }

  // ─── 3. Event delegation pada #todo-list (checkbox + delete) ─────────────
  const todoList = document.getElementById('todo-list');
  if (todoList) {
    todoList.addEventListener('click', (event) => {
      const target = event.target;

      if (target.classList.contains('todo-checkbox')) {
        const id = Number(target.dataset.id);
        toggleTodo(id);
      } else if (target.classList.contains('delete-btn')) {
        const id = Number(target.dataset.id);
        deleteTodo(id);
      }
    });
  }

  // ─── 4. Filter buttons (.filter-btn) ─────────────────────────────────────
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      setFilter(filter);
    });
  });

  // ─── 5. Tombol Hapus Selesai (#clear-completed-btn) ───────────────────────
  const clearBtn = document.getElementById('clear-completed-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearCompleted();
    });
  }
});
