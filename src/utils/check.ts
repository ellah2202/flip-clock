import { getById } from "./tools";

class Task {
    static count: number = 0;

    id: number;
    title: string;
    isDone: boolean;

    constructor(title: string, isDone = false, id?: number) {
        this.id = id ?? Task.count++;
        this.title = title;
        this.isDone = isDone;
        if (this.id >= Task.count) {
            Task.count = this.id + 1;
        }
    }
}

let tasks: Task[] = [
  new Task("Learn TypeScript"),
  new Task("Build a Pomodoro"),
];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  const list = getById("tasks-lists");
  if (!list) return;

  list.innerHTML = "";

  for (let index = 0; index < tasks.length; index++) {
    const element = tasks[index];
    list.innerHTML += `
        <li class="tasks__item ${element.isDone ? "is-done" : ""}" data-id="${element.id}">
          <span class="tasks__box ${element.isDone ? "is-checked" : ""}" aria-hidden="true">${element.isDone ? "✓" : ""}</span>
          <span class="tasks__label">${element.title}</span>
          <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
        </li>
    `;
  }
}

export function addItem(title : string)
{
  const trimmed = title.trim();
  if (!trimmed) return;

  tasks.push(new Task(trimmed));
  saveTasks();
  displayTasks();
  stat();
  progressionLevel();
}

export function removeItem(id: number) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  displayTasks();
  stat();
  progressionLevel();
}

export function toggleIsDone(id: number) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.isDone = !task.isDone;
  saveTasks();
  displayTasks();
  stat();
  progressionLevel();
}

export function initTodo() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    const parsed: Task[] = JSON.parse(savedTasks);
    tasks = parsed.map((task) => new Task(task.title, task.isDone, task.id));
  } else {
    saveTasks();
  }

  displayTasks();
  stat();
  progressionLevel();
}

export function clearDone() {
  tasks = tasks.filter((task) => !task.isDone);
  saveTasks();
  displayTasks();
  stat();
  progressionLevel();
}

export function stat() {
  const len = tasks.length;
  const done = tasks.filter((task) => task.isDone).length;

  const stats = getById("stats");
  if (stats) stats.textContent = `${done} / ${len} done`;
}

export function progressionLevel() {
  const len = tasks.length;
  const done = tasks.filter((task) => task.isDone).length;
  const percent = len === 0 ? 0 : (100 * done) / len;

  const bar = document.querySelector<HTMLElement>(".checklist-progress__bar");
  if (bar) bar.style.width = `${percent}%`;

  return percent;
}
