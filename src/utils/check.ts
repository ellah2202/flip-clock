import { getById } from "./tools";

class Task {
    static count: number = 0;

    id: number;
    title: string;
    isDone: boolean;

    constructor(title: string) {
        this.id = Task.count++;
        this.title = title;
        this.isDone = false;
    }
}

const tasks: Task[] = [
  new Task("Learn TypeScript"),
  new Task("Build a Pomodoro"),
];

export function addItem( title : string)
{
  new Task(title);
  tasks.push(new Task(title));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function displayTasks() {
  getById("tasks-lists").innerHTML += ``;
  const savedTasks = localStorage.getItem("tasks");

  const myTasks: Task[] = savedTasks
      ? JSON.parse(savedTasks)
      : [];
  
  for (let index = 0; index < myTasks.length; index++) {
    const element = myTasks[index];
    if (element.isDone) 
    {

    }
   
    getById("tasks-lists").innerHTML += `
        <li class="tasks__item">
          <span class="tasks__box ` + (element.isDone? "isDone" : "") + `" aria-hidden="true"></span>
          <span class="tasks__label">` + element.title + `</span>
          <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
        </li>
    `;
  }
}

export function removeItem(id: number) {
    const index = tasks.findIndex(task => task.id === id);

    if (index !== -1) {
        tasks.splice(index, 1);
        displayTasks();
    }
}

export function toggleIsDone(index: number) {
  const task = tasks[index];
  if (!task) return;

  task.isDone = !task.isDone;
  localStorage.setItem("tasks", JSON.stringify(tasks));

  const list = getById("tasks-lists");
  const item = list?.children[index] as HTMLElement | undefined;
  const box = item?.querySelector(".tasks__box") as HTMLElement | null;
  const label = item?.querySelector(".tasks__label");

  if (item && box) {
    item.classList.toggle("is-done", task.isDone);
    box.classList.toggle("is-checked", task.isDone);
    box.textContent = task.isDone ? "✓" : "";
  }

  // keep label reference used (no-op) to avoid unused warning in some setups
  void label;
}

export function initTodo() {
  displayTasks();
}

export function clearDone() {
  for (let index = 0; index < tasks.length; index++) {
    const element = tasks[index];
    if (element.isDone)
      removeItem(element.id)
  }
}

export function stat() {
  const len = tasks.length;
  const done = 0;
  for (let index = 0; index < tasks.length; index++) {
    const element = tasks[index];
    if (element.isDone)
      removeItem(element.id)
  }
  getById("stats").insertAdjacentHTML("afterbegin", done + " / " + len);
}

export function progressionLevel() {
  const len = tasks.length;
  const done = 0;
  for (let index = 0; index < tasks.length; index++) {
    const element = tasks[index];
    if (element.isDone)
      removeItem(element.id)
  }
  return ((100 * done)/len);
}
