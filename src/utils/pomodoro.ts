import { alarm } from "./alarm";
import { computed, signal } from "./signals";
import { setFlipEffect } from "./tools";

type Mode = "focus" | "short" | "long";

const MODES: Record<Mode, { label: string; minutes: number }> = {
  focus: { label: "focus", minutes: 25 },
  short: { label: "short break", minutes: 5 },
  long: { label: "long break", minutes: 15 },
};

export function initPomodoro() {
  let currentMode: Mode = "focus";
  let remainingSeconds = MODES[currentMode].minutes * 60;
  let isRunning = false;
  let intervalId: number | null = null;
  let completedFocus = 0;

  const remaining = signal(remainingSeconds);

  const minutes = computed(() =>
    String(Math.floor(remaining.value / 60)).padStart(2, "0")
  );
  const seconds = computed(() =>
    String(remaining.value % 60).padStart(2, "0")
  );

  const startBtn = document.querySelector<HTMLButtonElement>("#pomodoro-start");
  const resetBtn = document.querySelector<HTMLButtonElement>("#pomodoro-reset");
  const skipBtn = document.querySelector<HTMLButtonElement>("#pomodoro-skip");
  const tabs = document.querySelectorAll<HTMLAnchorElement>(".pomodoro-tabs__tab");
  const dots = document.querySelectorAll<HTMLElement>(".pomodoro-dots__dot");

  setFlipEffect("pomodoro-minutes", () => minutes.value);
  setFlipEffect("pomodoro-seconds", () => seconds.value);

  function render() {
    // if (labelEl) labelEl.textContent = MODES[currentMode].label;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.mode === currentMode;
      tab.classList.toggle("is-active", isActive);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-on", index < completedFocus);
    });

    if (startBtn) {
      startBtn.innerHTML = isRunning
        ? `<span aria-hidden="true">⏸</span> pause`
        : `<span aria-hidden="true">▶</span> start`;
    }
  }

  function syncTime() {
    remaining.value = remainingSeconds;
  }

  function stopInterval() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function setMode(mode: Mode) {
    currentMode = mode;
    remainingSeconds = MODES[mode].minutes * 60;
    isRunning = false;
    stopInterval();
    alarm.stop();
    syncTime();
    render();
  }

  function nextMode() {
    if (currentMode === "focus") {
      completedFocus = Math.min(completedFocus + 1, 4);
      if (completedFocus === 4) {
        setMode("long");
      } else {
        setMode("short");
      }
      return;
    }

    if (currentMode === "long") {
      completedFocus = 0;
    }

    setMode("focus");
  }

  function finishTimer() {
    stopInterval();
    isRunning = false;
    remainingSeconds = 0;
    syncTime();
    render();
    alarm.play();
    nextMode();
  }

  function tick() {
    if (remainingSeconds <= 0) {
      finishTimer();
      return;
    }

    remainingSeconds -= 1;
    syncTime();
    render();

    if (remainingSeconds <= 0) {
      finishTimer();
    }
  }

  function start() {
    if (isRunning) return;
    if (remainingSeconds <= 0) return;

    isRunning = true;
    stopInterval();
    intervalId = window.setInterval(tick, 1000);
    render();
  }

  function pause() {
    isRunning = false;
    stopInterval();
    render();
  }

  function toggleStart() {
    if (isRunning) {
      pause();
    } else {
      start();
    }
  }

  function reset() {
    isRunning = false;
    stopInterval();
    remainingSeconds = MODES[currentMode].minutes * 60;
    alarm.stop();
    syncTime();
    render();
  }

  function skip() {
    stopInterval();
    isRunning = false;
    alarm.stop();
    nextMode();
  }

  const onStart = () => toggleStart();
  const onReset = () => reset();
  const onSkip = () => skip();

  startBtn?.addEventListener("click", onStart);
  resetBtn?.addEventListener("click", onReset);
  skipBtn?.addEventListener("click", onSkip);

  const tabHandlers: Array<{ el: HTMLAnchorElement; handler: (event: Event) => void }> = [];
  tabs.forEach((tab) => {
    const handler = (event: Event) => {
      event.preventDefault();
      const mode = tab.dataset.mode as Mode | undefined;
      if (!mode || !(mode in MODES)) return;
      setMode(mode);
    };
    tab.addEventListener("click", handler);
    tabHandlers.push({ el: tab, handler });
  });

  syncTime();
  render();

  return () => {
    stopInterval();
    alarm.stop();
    startBtn?.removeEventListener("click", onStart);
    resetBtn?.removeEventListener("click", onReset);
    skipBtn?.removeEventListener("click", onSkip);
    tabHandlers.forEach(({ el, handler }) => el.removeEventListener("click", handler));
  };
}
