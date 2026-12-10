import { alarm } from "./alarm";
import { computed, signal } from "./signals";
import { setFlipEffect } from "./tools";
import { getSettings } from "./settings";

type Mode = "focus" | "short" | "long";

const MODE_LABELS: Record<Mode, string> = {
  focus: "focus",
  short: "short break",
  long: "long break",
};

const STORAGE_KEY = "pomodoro";

function isMode(value: unknown): value is Mode {
  return value === "focus" || value === "short" || value === "long";
}

function modeMinutes(mode: Mode) {
  const { work, short, long } = getSettings().pomodoro;

  if (mode === "focus") return work;
  if (mode === "short") return short;
  return long;
}

function sessionCount() {
  return Math.max(1, getSettings().pomodoro.sessions);
}

type PomodoroState = {
  currentMode: Mode;
  remainingSeconds: number;
  isRunning: boolean;
  completedFocus: number;
  endAt: number | null;
};

export function initPomodoro() {
  let currentMode: Mode = "focus";
  let remainingSeconds = modeMinutes(currentMode) * 60;
  let isRunning = false;
  let intervalId: number | null = null;
  let completedFocus = 0;
  let endAt: number | null = null;

  const savedState = localStorage.getItem(STORAGE_KEY);
  if (savedState) {
    const parsed: PomodoroState = JSON.parse(savedState);
    if (isMode(parsed.currentMode)) currentMode = parsed.currentMode;
    if (typeof parsed.remainingSeconds === "number") remainingSeconds = parsed.remainingSeconds;
    if (typeof parsed.completedFocus === "number") completedFocus = parsed.completedFocus;
    if (typeof parsed.isRunning === "boolean") isRunning = parsed.isRunning;
    if (typeof parsed.endAt === "number" || parsed.endAt === null) endAt = parsed.endAt ?? null;
  }

  const remaining = signal(remainingSeconds);

  const minutes = computed(() =>
    String(Math.floor(remaining.value / 60)).padStart(2, "0")
  );
  const seconds = computed(() =>
    String(remaining.value % 60).padStart(2, "0")
  );

  const labelEl = document.querySelector<HTMLElement>("#pomodoro-label");
  const startBtn = document.querySelector<HTMLButtonElement>("#pomodoro-start");
  const resetBtn = document.querySelector<HTMLButtonElement>("#pomodoro-reset");
  const skipBtn = document.querySelector<HTMLButtonElement>("#pomodoro-skip");
  const tabs = document.querySelectorAll<HTMLAnchorElement>(".pomodoro-tabs__tab");
  const dotsContainer = document.querySelector<HTMLElement>(".pomodoro-dots");
  let dots: HTMLElement[] = [];

  setFlipEffect("pomodoro-minutes", () => minutes.value);
  setFlipEffect("pomodoro-seconds", () => seconds.value);

  function saveState() {
    const state: PomodoroState = {
      currentMode,
      remainingSeconds,
      isRunning,
      completedFocus,
      endAt,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function renderDots() {
    if (!dotsContainer) return;

    const count = sessionCount();
    if (dotsContainer.children.length !== count) {
      dotsContainer.innerHTML = Array.from(
        { length: count },
        (_, index) => `<span class="pomodoro-dots__dot" data-dot="${index}"></span>`
      ).join("");
    }

    dots = Array.from(
      dotsContainer.querySelectorAll<HTMLElement>(".pomodoro-dots__dot")
    );
    dots.forEach((dot, index) => {
      dot.classList.toggle("is-on", index < completedFocus);
    });
  }

  function render() {
    if (labelEl) labelEl.textContent = MODE_LABELS[currentMode];

    tabs.forEach((tab) => {
      const isActive = tab.dataset.mode === currentMode;
      tab.classList.toggle("is-active", isActive);
    });

    renderDots();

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
    remainingSeconds = modeMinutes(mode) * 60;
    isRunning = false;
    endAt = null;
    stopInterval();
    syncTime();
    render();
    saveState();
  }

  function nextMode() {
    if (currentMode === "focus") {
      const sessions = sessionCount();
      completedFocus = Math.min(completedFocus + 1, sessions);
      if (completedFocus >= sessions) {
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
    endAt = null;
    remainingSeconds = 0;
    syncTime();
    render();
    nextMode();
    alarm.play();
  }

  function syncRunningTime() {
    if (!isRunning || endAt === null) return;

    remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    syncTime();
    render();
    saveState();

    if (remainingSeconds <= 0) {
      finishTimer();
    }
  }

  function tick() {
    syncRunningTime();
  }

  function start() {
    if (isRunning) return;
    if (remainingSeconds <= 0) return;

    // Démarrer le cycle suivant acquitte et coupe la sonnerie.
    alarm.stop();
    isRunning = true;
    endAt = Date.now() + remainingSeconds * 1000;
    stopInterval();
    intervalId = window.setInterval(tick, 1000);
    syncTime();
    render();
    saveState();
  }

  function pause() {
    if (isRunning && endAt !== null) {
      remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    }
    isRunning = false;
    endAt = null;
    stopInterval();
    syncTime();
    render();
    saveState();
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
    endAt = null;
    stopInterval();
    remainingSeconds = modeMinutes(currentMode) * 60;
    alarm.stop();
    syncTime();
    render();
    saveState();
  }

  function skip() {
    stopInterval();
    isRunning = false;
    endAt = null;
    alarm.stop();
    nextMode();
    saveState();
  }

  const onStart = () => toggleStart();
  const onReset = () => reset();
  const onSkip = () => skip();
  const onVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      syncRunningTime();
    }
  };

  startBtn?.addEventListener("click", onStart);
  resetBtn?.addEventListener("click", onReset);
  skipBtn?.addEventListener("click", onSkip);
  document.addEventListener("visibilitychange", onVisibilityChange);

  const tabHandlers: Array<{ el: HTMLAnchorElement; handler: (event: Event) => void }> = [];
  tabs.forEach((tab) => {
    const handler = (event: Event) => {
      event.preventDefault();
      const mode = tab.dataset.mode as Mode | undefined;
      if (!isMode(mode)) return;
      alarm.stop();
      setMode(mode);
    };
    tab.addEventListener("click", handler);
    tabHandlers.push({ el: tab, handler });
  });

  // Les réglages modifient les durées et le nombre de sessions à chaud.
  const onSettingsChange = () => {
    completedFocus = Math.min(completedFocus, sessionCount());

    // Un minuteur à l'arrêt repart sur la nouvelle durée du mode courant.
    if (!isRunning) {
      remainingSeconds = modeMinutes(currentMode) * 60;
      syncTime();
    }

    render();
    saveState();
  };
  window.addEventListener("settingschange", onSettingsChange);

  if (isRunning && endAt !== null) {
    remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  }

  syncTime();
  render();
  saveState();

  if (isRunning && remainingSeconds > 0 && endAt !== null) {
    stopInterval();
    intervalId = window.setInterval(tick, 1000);
  } else if (isRunning && remainingSeconds <= 0) {
    finishTimer();
  }

  return () => {
    if (isRunning && endAt !== null) {
      remainingSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      syncTime();
      saveState();
    } else {
      saveState();
    }

    stopInterval();
    alarm.stop();
    startBtn?.removeEventListener("click", onStart);
    resetBtn?.removeEventListener("click", onReset);
    skipBtn?.removeEventListener("click", onSkip);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("settingschange", onSettingsChange);
    tabHandlers.forEach(({ el, handler }) => el.removeEventListener("click", handler));
  };
}
