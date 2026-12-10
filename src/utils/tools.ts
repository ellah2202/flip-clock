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
    if (number > 0 && number < 12)
        return months[number];
}

export function getDays(number: number) {
    if (number > 0 && number < 8)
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

export function getTimestamp() {
    // return timestamp for lap time in format mm:ss.ms
    const now = new Date();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const milliseconds = String(now.getMilliseconds() / 10).padStart(2, "0");
    return `${minutes}:${seconds}.${milliseconds}`;
}
