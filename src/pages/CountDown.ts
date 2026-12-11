import CountDownModal from "../components/CountDownModal";
import { defaultCountDown } from "../utils/count";

export default function CountDown() {
    const fallback = defaultCountDown();

    return `
    <section aria-label="countdown">
        <div>
        <div class="count-title">
            <h2 id="event-title">${fallback.title}</h2>
            <p id="count-date">${fallback.date}</p>
        </div>
        <div class="flip count-content">
            <div class="card">
                <p class="card__label card__label--left">
                    Days
                </p>
                <span class="card__digits" id="days-left">0</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Hours
                </p>
                <span class="card__digits" id="hours-left">00</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Minutes
                </p>
                <span class="card__digits" id="minutes-left">00</span>
            </div>
            <div class="card">
                <p class="card__label card__label--left">
                    Secondes
                </p>
                <span class="card__digits" id="secondes-left">00</span>
            </div>
        </div>
        <div class="count-button">
            <button class="count-btn" type="button" id="count-modal-btn">
                <span aria-hidden="true">✚</span> Create a Countdown Timer
            </button>
        </div>
        </div>
        ${CountDownModal()}
    </section>        
    `;
}
