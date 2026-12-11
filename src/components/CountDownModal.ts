
export default function CountDownModal() {
    return `
    <section id="count-modal" class="modal" role="dialog" aria-modal="true" aria-label="Create a countdown">
        <div class="modal-content">
            <span class="close" id="count-modal-close" role="button" tabindex="0" aria-label="Close">&times;</span>
            <form id="count-form" class="count-form">
                <input type="date" id="count-date-input" aria-label="Date">
                <input type="time" id="count-time-input" aria-label="Time">
                <input type="text" id="count-title-input" placeholder="Title" aria-label="Title">
                <button class="count-btn" type="submit">Start countdown</button>
            </form>
            <h2>Preset Countdowns</h2>
            <ul class="count-list">
                <li data-preset="today">Today</li>
                <li data-preset="midnight">Midnight</li>
                <li data-preset="noon">Noon</li>
                <li data-preset="evening">Evening</li>
            </ul>
            <h2>Holidays</h2>
            <ul class="count-list">
                <li data-holiday="christmas">Christmas</li>
                <li data-holiday="newyear">New Year</li>
                <li data-holiday="valentine">Valentine's</li>
                <li data-holiday="halloween">Halloween</li>
            </ul>
            <h2>Quick Countdowns</h2>
            <ul class="count-list">
                <li data-quick="300">5 Minutes</li>
                <li data-quick="3600">1 Hour</li>
                <li data-quick="86400">24 h</li>
                <li data-quick="172800">48 h</li>
                <li data-quick="259200">72 h</li>
            </ul>
        </div>
    </section>
    `;
}
