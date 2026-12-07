export default function Checklist() {
  return `
    <section class="page-checklist" aria-label="Checklist">
      <div class="checklist-card">
        <div class="checklist-card__header">
          <h1>check list</h1>
          <span class="checklist-card__count">2 / 5 done</span>
        </div>

        <div class="checklist-progress" aria-hidden="true">
          <div class="checklist-progress__bar" style="width: 40%"></div>
        </div>

        <div class="checklist-add">
          <input type="text" id="inputField" placeholder="Add a task..." aria-label="Add a task" />
          <button id="submitButton" type="button" aria-label="Add task">+</button>
        </div>

        <ul class="tasks">
          <li class="tasks__item is-done">
            <span class="tasks__box is-checked" aria-hidden="true">✓</span>
            <span class="tasks__label">Finish the report</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
          </li>
          <li class="tasks__item is-done">
            <span class="tasks__box is-checked" aria-hidden="true">✓</span>
            <span class="tasks__label">Reply to emails</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
          </li>
          <li class="tasks__item">
            <span class="tasks__box" aria-hidden="true"></span>
            <span class="tasks__label">Go for a walk</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
          </li>
          <li class="tasks__item">
            <span class="tasks__box" aria-hidden="true"></span>
            <span class="tasks__label">Read 20 pages</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
          </li>
          <li class="tasks__item">
            <span class="tasks__box" aria-hidden="true"></span>
            <span class="tasks__label">Plan tomorrow</span>
            <button class="tasks__remove" type="button" aria-label="Remove task">✕</button>
          </li>
        </ul>

        <a href="#" class="checklist-clear">Clear completed</a>
      </div>
    </section>
  `;
}
