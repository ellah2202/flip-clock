export default function Clock() {
  return `
    <section class="flip page-clock" aria-label="Heure">
      <div class="card">
        <p id="days"></p>
        <p id="dates"></p>
        <p id="months"></p>
        <p id="times">
          <span id="hours"></span>
          <span id="minutes"></span>
          <span id="secondes"></span>
        </p>
      </div>
      <div class="card">
        <span class="card__label card__label--left" id="date">01 déc.</span>
        <span class="card__digits" id="hours">23</span>
      </div>

      <div class="card">
        <span class="card__label card__label--right" id="day">mardi</span>
        <span class="card__digits" id="minutes">58</span>
        <span class="card__seconds" id="seconds">49</span>
      </div>
    </section>
  `;
}

/******LAAAAAAAAAAAAAAAAAAAAAAAAAAA */
