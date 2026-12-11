import clockUrl from "../assets/icon/clock.svg";
import checkboxUrl from "../assets/icon/checkbox.svg";
import hourglassUrl from "../assets/icon/hourglass.svg";
import stopwatchUrl from "../assets/icon/stopwatch.svg";
import countdownUrl from "../assets/icon/countdown.svg";

export default function Navbar() {
  return `
    <nav class="dock" aria-label="Modes">
      <a class="dock__item" href="#clock" data-page="clock">
        <span class="icon-mask" style="--icon-src: url('${clockUrl}')" aria-hidden="true"></span>
        <span>Clock</span>
      </a>
      <a class="dock__item" href="#checklist" data-page="checklist">
        <span class="icon-mask" style="--icon-src: url('${checkboxUrl}')" aria-hidden="true"></span>
        <span>Checklist</span>
      </a>
      <a class="dock__item" href="#pomodoro" data-page="pomodoro">
        <span class="icon-mask" style="--icon-src: url('${hourglassUrl}')" aria-hidden="true"></span>
        <span>Pomodoro</span>
      </a>
      <a class="dock__item" href="#timer" data-page="timer">
        <span class="icon-mask" style="--icon-src: url('${stopwatchUrl}')" aria-hidden="true"></span>
        <span>StopWatch</span>
      </a>
      <a class="dock__item" href="#countdown" data-page="countdown">
        <span class="icon-mask" style="--icon-src: url('${countdownUrl}')" aria-hidden="true"></span>
        <span>CountDown</span>
      </a>
    </nav>
  `;
}
