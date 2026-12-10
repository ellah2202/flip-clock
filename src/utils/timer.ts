import { getById } from "./tools";
import FlipDigit from "./flip";

class TimerLap {
    static count: number = 0;

    id: number;
    name: string;
    timeStamps: string;

    constructor(timeStamps: string, id?: number, name?: string) {
        this.id = id ?? TimerLap.count++;
        this.name = name ?? `Lap ${this.id}`;
        this.timeStamps = timeStamps;
        if (this.id >= TimerLap.count) {
            TimerLap.count = this.id + 1;
        }
    }
}

let laps: TimerLap[] = [];
let elapsedMs = 0;
let running = false;
let intervalId: number | null = null;
let lastTick = 0;
let minFlip: FlipDigit | null = null;
let secFlip: FlipDigit | null = null;

function formatTime(ms: number) {
    const totalCentiseconds = Math.floor(ms / 10);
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

function renderTime() {
    const { minutes, seconds, centiseconds } = formatTime(elapsedMs);
    const msEl = getById("timer-ms");

    if (minFlip) minFlip.set(minutes);
    if (secFlip) secFlip.set(seconds);
    if (msEl) msEl.textContent = centiseconds;
}

function setStartLabel(isRunning: boolean) {
    const startBtn = document.querySelector<HTMLButtonElement>(".timer-btn--start");
    if (!startBtn) return;

    startBtn.innerHTML = isRunning
        ? '<span aria-hidden="true">⏸</span> pause'
        : '<span aria-hidden="true">▶</span> start';
}

function stopInterval() {
    if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
    }
}

function tick() {
    const now = Date.now();
    elapsedMs += now - lastTick;
    lastTick = now;
    renderTime();
}

function startTimer() {
    if (running) return;
    running = true;
    lastTick = Date.now();
    intervalId = window.setInterval(tick, 10);
    setStartLabel(true);
}

function pauseTimer() {
    if (!running) return;
    tick();
    running = false;
    stopInterval();
    setStartLabel(false);
}

function initStartTimer(){
    stopInterval();
    running = false;
    elapsedMs = 0;
    laps = [];
    TimerLap.count = 0;
    const minEl = getById("timer-min");
    const secEl = getById("timer-sec");
    
    if (minEl) {
        minEl.textContent = "00";
        minFlip = new FlipDigit(minEl);
    } else {
        minFlip = null;
    }

    if (secEl) {
        secEl.textContent = "00";
        secFlip = new FlipDigit(secEl);
    } else {
        secFlip = null;
    }

    renderTime();
    displayLaps();
    setStartLabel(false);
}

export function initTimer() {
    const startBtn = document.querySelector<HTMLButtonElement>(".timer-btn--start");
    const resetBtn = document.querySelector<HTMLButtonElement>(".timer-btn--small");
    const lapBtn = document.querySelector<HTMLButtonElement>(".timer-btn--lap");

    initStartTimer()
    
    const onStartClick = () => {
        if (running) {
            pauseTimer();
        } else {
            startTimer();
        }
    };

    const onResetClick = () => {
        resetTimer();
    };

    const onLapClick = () => {
        setLap();
        displayLaps();
    };

    startBtn?.addEventListener("click", onStartClick);
    resetBtn?.addEventListener("click", onResetClick);
    lapBtn?.addEventListener("click", onLapClick);

    return () => {
        stopInterval();
        running = false;
        startBtn?.removeEventListener("click", onStartClick);
        resetBtn?.removeEventListener("click", onResetClick);
        lapBtn?.removeEventListener("click", onLapClick);
    };
}

export function displayLaps() {
    const list = getById("lap-lists");
    if (!list) return;

    list.innerHTML = "";

    for (let index = laps.length - 1; index >= 0; index--) {
        const element = laps[index];
        list.innerHTML += `
            <li class="timer-laps__item">
                <span>${element.name}</span>
                <span>${element.timeStamps}</span>
            </li>
        `;
    }
}

export function editLapName(id: number, newName: string) {
    const lap = laps.find((item) => item.id === id);
    if (!lap) return;
    lap.name = newName;
    displayLaps();
}

export function setLap() {
    if (elapsedMs === 0) return;
    const { minutes, seconds, centiseconds } = formatTime(elapsedMs);
    laps.push(new TimerLap(`${minutes}:${seconds}.${centiseconds}`));
}

export function resetTimer() {
    stopInterval();
    running = false;
    elapsedMs = 0;
    laps = [];
    TimerLap.count = 0;
    renderTime();
    displayLaps();
    setStartLabel(false);
}
