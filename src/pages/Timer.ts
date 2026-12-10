export default function Timer() {
  return `
    <section class="page-timer" aria-label="Timer">
      
    <h1> Timer </h1>

    <div class="timer-row">
        <div class="timer-card">
          <span class="timer-card__label">min</span>
          <span class="timer-card__number" id="timer-min"></span>
        </div>

        <div class="timer-card">
          <span class="timer-card__label">sec</span>
          <span class="timer-card__number" id="timer-sec">51</span>
          <span class="timer-card__sub" id="timer-ms">49</span>
        </div>

        <div class="timer-laps">
          <h2 class="timer-laps__title">laps</h2>
          <div class="laps-list">
            <ul class="timer-laps__list" id="lap-lists">
              <li class="timer-laps__item"><span>Lap name</span><span>MM:SS.MS</span></li>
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
