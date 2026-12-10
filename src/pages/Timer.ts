export default function Timer() {
  return `
    <section class="page-timer" aria-label="Timer">
      
    <h1> STOP WATCH </h1>

    <div class="timer-row">
        <div class="timer-card">
          <span class="timer-card__label">min</span>
          <span class="timer-card__number" id="timer-min">00</span>
        </div>

        <div class="timer-card">
          <span class="timer-card__label">sec</span>
          <span class="timer-card__number" id="timer-sec">00</span>
          <span class="timer-card__sub" id="timer-ms">00</span>
        </div>

        <div class="timer-laps">
          <h2 class="timer-laps__title">laps</h2>
          <div class="laps-list">
            <ul class="timer-laps__list" id="lap-lists">
            </ul>
          </div>
        </div>
      </div>

      <div class="timer-controls">
        <button class="timer-btn timer-btn--small" type="button" aria-label="Reset">↺</button>
        <button class="timer-btn timer-btn--start" type="button">
          <span aria-hidden="true">▶</span> start
        </button>
        <button class="timer-btn timer-btn--lap" type="button">
          <span aria-hidden="true">⚑</span> lap
        </button>
      </div>
    </section>
  `;
}
