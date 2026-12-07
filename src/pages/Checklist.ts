

export default function Checklist() {
  return `
    <section class="page-checklist" aria-label="Checklist">
      <div class="checklist-card">
        <div class="checklist-card__header">
          <h1>Today's tasks</h1>
          <span class="checklist-card__count" id="stats">Done</span>
        </div>

        <div class="checklist-progress" aria-hidden="true">
          <div class="checklist-progress__bar" style="width: 40%"></div>
        </div>

        <div class="checklist-add">
          <input type="text" id="inputField" placeholder="Add a task..." aria-label="Add a task" />
          <button id="submitButton" type="button" aria-label="Add task">✚</button>
        </div>

        <ul class="tasks" id="tasks-lists">
        </ul>
        <a href="#" class="checklist-clear">Clear completed</a>
      </div>
    </section>
  `;
}

