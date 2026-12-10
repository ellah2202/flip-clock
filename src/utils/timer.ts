import { getById, getTime, getTimestamp, setEffect, setFlipEffect } from "./tools";
import FlipDigit from "./flip";

class TimerLap {
    static count: number = 0;

    id: number;
    timeStamps: string;

    constructor (id?: number, timestamp?: string) {
        this.id = id ?? TimerLap.count++;
        this.timeStamps = timestamp ?? getTimestamp(0);
        if (this.id >= TimerLap.count) {
            TimerLap.count = this.id + 1;
        }
    }
}

let laps : TimerLap[];
let elapsedMs = 0;
let running = false;
let intervalId: number | null = null;
let lastTick = 0;

function displayTimer() {
    const { minutes, seconds, centiseconds } = getTime(elapsedMs);
    setFlipEffect("timer-min", () => minutes);
    setFlipEffect("timer-sec", () => seconds);
    setEffect("timer-ms", () => centiseconds);
}

function displayLaps () {
    const list = getById("lap-lists");
    if (!list) return;

    list.innerHTML = "";

    for (let index = 0; index < laps.length; index++) {
        const element = laps[index];
        list.innerHTML += `
            <li class="timer-laps__item">
                <span> Lap ${element.id} </span>
                <span> ${element.timeStamps} </span>
            </li>
        `;
    }
}

function resetTimer(btn: HTMLButtonElement) {
    running = false;
    stopInterval();
    elapsedMs = 0;
    laps = [];
    TimerLap.count = 0;
    displayTimer();
    displayLaps();
    setStartLabel(btn, false);
}

function addLap() {
    if (elapsedMs === 0) return;
    laps.push(new TimerLap(null, getTimestamp(elapsedMs)));
}

const setStartLabel = (btn : HTMLButtonElement,  isRunning: boolean) => {
    btn.innerHTML = isRunning
      ? '<span aria-hidden="true">⏸</span> pause'
      : '<span aria-hidden="true">▶</span> start';
    btn.setAttribute("aria-pressed", String(isRunning));
};

const stopInterval = () => {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
};

const tick = () => {
    const now = Date.now();
    elapsedMs += now - lastTick;
    lastTick = now;
    displayTimer();
};

const start = (btn : HTMLButtonElement) => {
    if (running) return;
    running = true;
    lastTick = Date.now();
    intervalId = window.setInterval(tick, 10);
    setStartLabel(btn, true);
};

const pause = (btn : HTMLButtonElement) => {
    if (!running) return;
    tick();
    running = false;
    stopInterval();
    setStartLabel(btn, false);
};

export function initTimer() {
    const minEl = getById("timer-min");
    const secEl = getById("timer-sec");
    const msEl = getById("timer-ms");
    const lapList = getById("lap-lists");

    const startBtn = document.querySelector<HTMLButtonElement>(".timer-btn--start");
    const resetBtn = document.querySelector<HTMLButtonElement>(".timer-btn--small");
    const lapBtn = document.querySelector<HTMLButtonElement>(".timer-btn--lap");

    if (!minEl || !secEl || !msEl || !startBtn || !resetBtn || !lapBtn || !lapList) {
        return () => {};
    }

    resetTimer(startBtn);

    const onStartClick = () => {
    if (running) {
        pause(startBtn);
    } else {
        start(startBtn);
    }
    };

    const onResetClick = () => {
        resetTimer(startBtn);
    };

    const onLapClick = () => {
        addLap();
    };

    startBtn.addEventListener("click", onStartClick);
    resetBtn.addEventListener("click", onResetClick);
    lapBtn.addEventListener("click", onLapClick);

    resetTimer(startBtn);

    return () => {
        stopInterval();
        startBtn.removeEventListener("click", onStartClick);
        resetBtn.removeEventListener("click", onResetClick);
        lapBtn.removeEventListener("click", onLapClick);
    };
}

