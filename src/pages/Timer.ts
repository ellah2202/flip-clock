export default function Timer() {
  return `
    <section class="page-timer" aria-label="Timer">
      <div class="timer-row">
        <div class="timer-card">
          <span class="timer-card__label">min</span>
          <span class="timer-card__number">00</span>
        </div>

        <div class="timer-card">
          <span class="timer-card__label">sec</span>
          <span class="timer-card__number">51</span>
          <span class="timer-card__sub">49</span>
        </div>

        <div class="timer-laps">
          <h2 class="timer-laps__title">laps</h2>
          <ul class="timer-laps__list">
            <li class="timer-laps__item"><span>lap 3</span><span>00:12.40</span></li>
            <li class="timer-laps__item"><span>lap 2</span><span>00:18.07</span></li>
            <li class="timer-laps__item"><span>lap 1</span><span>00:20.55</span></li>
          </ul>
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
