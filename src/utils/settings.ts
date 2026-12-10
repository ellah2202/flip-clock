export type ClockSettings = {
  size: number;
  radius: number;
  format24: boolean;
  showSeconds: boolean;
  showDate: boolean;
};

export type PomodoroSettings = {
  work: number;
  short: number;
  long: number;
  sessions: number;
};

export type AppSettings = {
  clock: ClockSettings;
  pomodoro: PomodoroSettings;
};

const STORAGE_KEY = "settings";

export const DEFAULT_SETTINGS: AppSettings = {
  clock: {
    size: 100,
    radius: 22,
    format24: true,
    showSeconds: true,
    showDate: true,
  },
  pomodoro: {
    work: 25,
    short: 15,
    long: 5,
    sessions: 4,
  },
};

function cloneDefaults(): AppSettings {
  return {
    clock: { ...DEFAULT_SETTINGS.clock },
    pomodoro: { ...DEFAULT_SETTINGS.pomodoro },
  };
}

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();

    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      clock: { ...DEFAULT_SETTINGS.clock, ...(parsed.clock ?? {}) },
      pomodoro: { ...DEFAULT_SETTINGS.pomodoro, ...(parsed.pomodoro ?? {}) },
    };
  } catch {
    return cloneDefaults();
  }
}

let currentSettings = loadSettings();

export function getSettings(): AppSettings {
  return currentSettings;
}

export function applySettings() {
  const root = document.documentElement;
  const { clock } = currentSettings;

  root.style.setProperty("--clock-scale", String(clock.size / 100));
  root.style.setProperty("--clock-radius", `${clock.radius}%`);
  root.dataset.clockFormat = clock.format24 ? "24" : "12";
  root.dataset.clockSeconds = String(clock.showSeconds);
  root.dataset.clockDate = String(clock.showDate);
}

function commit(next: AppSettings) {
  currentSettings = next;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
  } catch {
    // localStorage indisponible : les réglages restent valables pour la session.
  }

  applySettings();
  window.dispatchEvent(new CustomEvent("settingschange"));
}

export function updateClockSettings(patch: Partial<ClockSettings>) {
  commit({
    ...currentSettings,
    clock: { ...currentSettings.clock, ...patch },
  });
}

export function updatePomodoroSettings(patch: Partial<PomodoroSettings>) {
  commit({
    ...currentSettings,
    pomodoro: { ...currentSettings.pomodoro, ...patch },
  });
}

export function resetSettings() {
  commit(cloneDefaults());
}

applySettings();
