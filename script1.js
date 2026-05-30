// --- 1. State Initialization ---
// Load from localStorage, or default to an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// --- 2. DOM Elements ---
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterContainer = document.getElementById('filters');

// --- 3. Core Functions (CRUD & Persistence) ---

function saveToLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  todoList.innerHTML = ''; // Clear current DOM list
  
  // Apply filtering logic
  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Dynamically create DOM elements for each task
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id; // Store ID for event delegation
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <label>
        <input type="checkbox" class="toggle-checkbox" ${task.completed ? 'checked' : ''}>
        <span>${task.text}</span>
      </label>
      <button class="delete-btn">Delete</button>
    `;
    
    todoList.appendChild(li);
  });
}

function addTask(text) {
  const newTask = {
    id: Date.now().toString(), // Unique ID based on timestamp
    text: text,
    completed: false
  };
  tasks.push(newTask);
  saveToLocalStorage();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveToLocalStorage();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveToLocalStorage();
  renderTasks();
}

// --- 4. Event Listeners ---

// Form Submission (Create)
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== '') {
    addTask(text);
    input.value = ''; // Clear input
  }
});

// Event Delegation for the List (Update & Delete)
// We listen on the parent <ul> instead of individual buttons/checkboxes
todoList.addEventListener('click', (e) => {
  // Find the closest 'li' to get the task ID
  const li = e.target.closest('li');
  if (!li) return;
  
  const id = li.dataset.id;

  // Handle Delete button click
  if (e.target.classList.contains('delete-btn')) {
    deleteTask(id);
  }
  
  // Handle Checkbox toggle
  if (e.target.classList.contains('toggle-checkbox')) {
    toggleTask(id);
  }
});

// Filter Buttons handling
filterContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-btn')) {
    // Update active UI state
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update state and re-render
    currentFilter = e.target.dataset.filter;
    renderTasks();
  }
});

// Initial Render on page load
renderTasks();