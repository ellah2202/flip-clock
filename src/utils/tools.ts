import { effect } from "./signals";
import FlipDigit from "./flip";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];


export function getById(id:string) {
    return document.querySelector<HTMLElement>('#' + id);
}

export function setEffect(id: string, getValue: () => string) {
    effect(() => {
        const element = getById(id);
        if (element) element.innerHTML = getValue();
    });
}

export function setFlipEffect(id: string, getValue: () => string) {
    const element = getById(id);
    if (!element) return;

    const initialValue = getValue();
    element.textContent = initialValue;
    const flipElement = new FlipDigit(element);

    effect(() => {
        flipElement.set(getValue());
    });
}

export function getMonths(number: number) {
    if (number >= 0 && number < 12)
        return months[number];
}

export function getDays(number: number) {
    if (number >= 0 && number < 7)
        return days[number];
}

export function fullScreen() {
    const docElm = document.documentElement as any;
    if (docElm.requestFullscreen) {
        docElm.requestFullscreen();
    } else if (docElm.mozRequestFullScreen) { /* Firefox */
        docElm.mozRequestFullScreen();
    } else if (docElm.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
        docElm.webkitRequestFullscreen();
    } else if (docElm.msRequestFullscreen) { /* IE/Edge */
        docElm.msRequestFullscreen();
    }
}

export function getTime(elapsedMs: number) {
  const totalCentiseconds = Math.floor(elapsedMs / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return {
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    centiseconds: String(centiseconds).padStart(2, "0"),
  };
}

export function getTimestamp(elapsedMs: number) {
  const { minutes, seconds, centiseconds } = getTime(elapsedMs);
  return `${minutes}:${seconds}.${centiseconds}`;
}
