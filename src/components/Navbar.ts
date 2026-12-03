type Pages = "clock" | "checklist" | "pomodoro" | "timer";

export default function Navbar() {
  return `
    <nav class="dock" aria-label="Modes">
      <a class="dock__item" href="#clock" data-page="clock">
        <img src="./src/assets/icon/clock.svg" alt="" />
        <span>Clock</span>
      </a>
      <a class="dock__item" href="#checklist" data-page="checklist">
        <img src="./src/assets/icon/checkbox.svg" alt="" />
        <span>Checklist</span>
      </a>
      <a class="dock__item" href="#pomodoro" data-page="pomodoro">
        <img src="./src/assets/icon/hourglass.svg" alt="" />
        <span>Pomodoro</span>
      </a>
      <a class="dock__item" href="#timer" data-page="timer">
        <img src="./src/assets/icon/stopwatch.svg" alt="" />
        <span>Timer</span>
      </a>
    </nav>
  `;
}
