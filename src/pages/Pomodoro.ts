import { getSettings } from "../utils/settings";

export default function Pomodoro() {
  const sessions = Math.max(1, getSettings().pomodoro.sessions);
  const dots = Array.from(
    { length: sessions },
    (_, index) => `<span class="pomodoro-dots__dot" data-dot="${index}"></span>`
  ).join("");

  return `
    <section class="page-pomodoro" aria-label="Pomodoro">
      <div class="pomodoro-tabs" aria-label="Mode">
        <a href="#" class="pomodoro-tabs__tab is-active" data-mode="focus">focus</a>
        <a href="#" class="pomodoro-tabs__tab" data-mode="short">short break</a>
        <a href="#" class="pomodoro-tabs__tab" data-mode="long">long break</a>
      </div>

      <div class="pomodoro-row">
        <div class="pomodoro-card">
          <span class="pomodoro-card__label">minutes</span>
          <span class="pomodoro-card__number" id="pomodoro-minutes">25</span>
        </div>
        <div class="pomodoro-card">
          <span class="pomodoro-card__label">secondes</span>
          <span class="pomodoro-card__number" id="pomodoro-seconds">00</span>
        </div>
      </div>

      <div class="pomodoro-controls">
        <button class="pomodoro-btn pomodoro-btn--small" id="pomodoro-reset" type="button" aria-label="Reset">↺</button>
        <button class="pomodoro-btn pomodoro-btn--start" id="pomodoro-start" type="button">
          <span aria-hidden="true">▶</span> start
        </button>
        <button class="pomodoro-btn pomodoro-btn--small" id="pomodoro-skip" type="button" aria-label="Skip">⏭</button>
      </div>

      <div class="pomodoro-dots" aria-label="Progress">
        ${dots}
      </div>
    </section>
  `;
}
