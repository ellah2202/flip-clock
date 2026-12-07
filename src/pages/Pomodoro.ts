export default function Pomodoro() {
  return `
    <section class="page-pomodoro" aria-label="Pomodoro">
      <div class="pomodoro-tabs" aria-label="Mode">
        <a href="#" class="pomodoro-tabs__tab is-active">focus</a>
        <a href="#" class="pomodoro-tabs__tab">short break</a>
        <a href="#" class="pomodoro-tabs__tab">long break</a>
      </div>

      <div class="pomodoro-row">
        <div class="pomodoro-card">
          <span class="pomodoro-card__label">focus</span>
          <span class="pomodoro-card__number">25</span>
        </div>
        <div class="pomodoro-card">
          <span class="pomodoro-card__label">min · sec</span>
          <span class="pomodoro-card__number">00</span>
        </div>
      </div>

      <div class="pomodoro-controls">
        <button class="pomodoro-btn pomodoro-btn--small" type="button" aria-label="Reset">↺</button>
        <button class="pomodoro-btn pomodoro-btn--start" type="button">
          <span aria-hidden="true">▶</span> start
        </button>
        <button class="pomodoro-btn pomodoro-btn--small" type="button" aria-label="Skip">⏭</button>
      </div>

      <div class="pomodoro-dots" aria-label="Progress">
        <span class="pomodoro-dots__dot is-on"></span>
        <span class="pomodoro-dots__dot is-on"></span>
        <span class="pomodoro-dots__dot"></span>
        <span class="pomodoro-dots__dot"></span>
      </div>
    </section>
  `;
}
