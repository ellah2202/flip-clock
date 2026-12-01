import { effect } from "./signals";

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
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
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

export function getMonths(number: number) {
    if (number > 0 && number < 12)
        return months[number];
}

export function getDays(number: number) {
    if (number > 0 && number < 8)
        return days[number];
}
