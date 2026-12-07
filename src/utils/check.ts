import { getById } from "./tools";


interface Task {
    id: number;
    title: string;
    completed: boolean;
}

const tasks: Task[] = [
    {
        id: 1,
        title: "Learn TypeScript",
        completed: false
    },
    {
        id: 2,
        title: "Build a Pomodoro",
        completed: true
    }
];

export function initTodo() {
  // Save
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Load
  const savedTasks = localStorage.getItem("tasks");

  const myTasks: Task[] = savedTasks
      ? JSON.parse(savedTasks)
      : [];
  
  for (let index = 0; index < myTasks.length; index++) {
    const element = myTasks[index];
    getById("tasks-lists").innerHTML += `
       <li class="tasks__item is-done">
            <span class="tasks__box is-checked" aria-hidden="true">✓</span>
            <span class="tasks__label">` + element.title + `</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
        </li>
    `;
  }
}
