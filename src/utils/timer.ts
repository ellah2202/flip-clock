import { getById, getTimestamp, setEffect, setFlipEffect } from "./tools";
import { computed, signal } from "./signals";

class TimerLap {
    static count: number = 0;

    id: number;
    name: string;
    timeStamps: string;

    constructor (id?: number, name?: string) {
        this.id = id ?? TimerLap.count++;
        this.name = name ?? "Lap" + id;
        this.timeStamps = getTimestamp();
        if (this.id >= TimerLap.count) {
            TimerLap.count = this.id + 1;
        }
    }
}

let laps : TimerLap[];

export function initTimer() {
  const now = signal(new Date());

  const milliseconds = computed(() => String(Math.floor(now.value.getMilliseconds() / 10)).padStart(2, "0"));
  const minutes = computed(() => String(now.value.getMinutes()).padStart(2, "0"));
  const seconds = computed(() => String(now.value.getSeconds()).padStart(2, "0"));

  const intervalId = setInterval(() => {
    now.value = new Date();
  }, 75);

  setFlipEffect("timer-min", () => minutes.value);
  setFlipEffect("timer-sec", () => seconds.value);
  setEffect("timer-ms", () => milliseconds.value);

  return () => clearInterval(intervalId);
}

export function displayLaps () {
    const list = getById("lap-lists");
    if (!list) return;

    list.innerHTML = "";

    for (let index = 0; index < laps.length; index++) {
        const element = laps[index];
        list.innerHTML += `
            <li class="timer-laps__item">
                <span> Lap ${element.name} </span>
                <span> ${element.timeStamps} </span>
            </li>
        `;
    }
}

export function editLapName(id : number, newName : string) {
    console.log (id ,":", newName);
    //in progress
}

export function setLap() {
    laps.push(new TimerLap());
}

export function resetTimer() {
    TimerLap.count = 0;
    laps.slice(0, laps.length);
    displayLaps();
}

