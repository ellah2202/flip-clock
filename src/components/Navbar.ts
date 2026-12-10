import clockUrl from "../assets/icon/clock.svg";
import checkboxUrl from "../assets/icon/checkbox.svg";
import hourglassUrl from "../assets/icon/hourglass.svg";
import stopwatchUrl from "../assets/icon/stopwatch.svg";
import countdownUrl from "../assets/icon/countdown.svg";

export default function Navbar() {
  return `
    <nav class="dock" aria-label="Modes">
      <a class="dock__item" href="#clock" data-page="clock">
        <img src="${clockUrl}" alt="" />
        <span>Clock</span>
      </a>
      <a class="dock__item" href="#checklist" data-page="checklist">
        <img src="${checkboxUrl}" alt="" />
        <span>Checklist</span>
      </a>
      <a class="dock__item" href="#pomodoro" data-page="pomodoro">
        <img src="${hourglassUrl}" alt="" />
        <span>Pomodoro</span>
      </a>
      <a class="dock__item" href="#timer" data-page="timer">
        <img src="${stopwatchUrl}" alt="" />
        <span>StopWatch</span>
      </a>
      <a class="dock__item" href="#timer" data-page="countdown">
        <img src="${countdownUrl}" alt="" />
        <span>CountDown</span>
      </a>
    </nav>
  `;
}
