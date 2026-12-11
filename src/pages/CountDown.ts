
export default function CountDown() {
    return `
    <section aria-label="countdown">
        <div>
        <div class="count-title">
            <h2 id="event-title">Super Important Meeting</h2>
            <p id="count-date">Monday, 11 January 2027</p>
        </div>
        <div class="flip count-content">
            <div class="card">
                <p class="card__label card__label--left">
                    Days
                </p>
                <span class="card__digits" id="days-left">41</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Hours
                </p>
                <span class="card__digits" id="hours-left">1</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Minutes
                </p>
                <span class="card__digits" id="minutes-left">21</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Secondes
                </p>
                <span class="card__digits" id="secondes-left">34</span>
            </div>
        </div>
        <div class="count-button">
            <button class="count-btn" type="button" id="count-modal-btn">
                <span aria-hidden="true">✚</span> Create a Countdown Timer
            </button>
        </div>
        </div>
    </section>        
    `;
}
