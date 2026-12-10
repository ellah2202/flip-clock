
export default function CountDown() {
    return `
    <section class="flip" aria-label="countdown">

      <div class="card">
        <span class="card__digits" id="days-left">41</span>
      </div>
      <div class="card">
        <span class="card__digits" id="hours-left">1</span>
      </div>
      <div class="card">
        <span class="card__digits" id="minutes-left">21</span>
      </div>
      <div class="card">
        <span class="card__digits" id="secondes-left">34</span>
      </div>

    </section>        
    `;
}
