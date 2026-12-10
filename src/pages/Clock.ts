export default function Clock() {
  return `
    <section class="flip page-clock" aria-label="Heure">
      <div class="card">
        <p class="card__label card__label--left" id="date">
          <span id="dates"></span>
          <span id="months"></span>
        </p>
        <span class="card__digits" id="hours"></span>
        <span class="card__period" id="period"></span>
      </div>

      <div class="card">
        <span class="card__label card__label--right" id="days">mardi</span>
        <span class="card__digits" id="minutes"></span>
        <span class="card__seconds" id="secondes"></span>
      </div>
    </section>
  `;
}

