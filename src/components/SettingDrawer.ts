/* ==========================================================================
   Settings drawer — panneau de réglages minimaliste, ancré à droite.
   Ouvert depuis l'icône "Réglages" du header (#settings-toggle).
   ========================================================================== */

import {
  getSettings,
  resetSettings,
  updateClockSettings,
  updatePomodoroSettings,
} from "../utils/settings";

const PALETTES = [
  { name: "rose", label: "Rose", bg: "#ffffff", accent: "#ff8585" },
  { name: "green", label: "Vert", bg: "#f6faf6", accent: "#63a96a" },
  { name: "blue", label: "Bleu", bg: "#f5f8fd", accent: "#6b8fd6" },
  { name: "gray", label: "Gris", bg: "#f7f7f8", accent: "#8b8b95" },
  { name: "beige", label: "Beige", bg: "#fdf9f1", accent: "#c8a36a" },
] as const;

const PRESETS: Record<string, { work: number; short: number; long: number }> = {
  classic: { work: 25, short: 5, long: 15 },
  short: { work: 15, short: 3, long: 9 },
  long: { work: 50, short: 10, long: 30 },
};

function stepper(
  label: string,
  id: string,
  value: number,
  unit: string,
  min: number,
  max: number
) {
  const unitMarkup = unit ? `<span class="stepper__unit">${unit}</span>` : "";

  return `
    <div class="stepper-row">
      <span class="stepper-row__label">${label}</span>
      <div class="stepper">
        <button class="stepper__btn" type="button" aria-label="Diminuer ${label}"
          data-step="-1" data-target="${id}" data-min="${min}" data-max="${max}">−</button>
        <output class="stepper__value" id="${id}">${value}</output>
        ${unitMarkup}
        <button class="stepper__btn" type="button" aria-label="Augmenter ${label}"
          data-step="1" data-target="${id}" data-min="${min}" data-max="${max}">+</button>
      </div>
    </div>
  `;
}

export default function SettingsDrawer() {
  const swatches = PALETTES.map(
    (palette) => `
      <button class="swatch${palette.name === "rose" ? " is-active" : ""}" type="button"
        role="radio" aria-checked="${palette.name === "rose"}"
        aria-label="${palette.label}" title="${palette.label}"
        data-palette="${palette.name}"
        style="--swatch-bg:${palette.bg};--swatch-accent:${palette.accent}"></button>
    `
  ).join("");

  return `
    <div class="settings-drawer" id="settings-drawer" hidden>
      <div class="settings-drawer__backdrop" data-settings-close></div>

      <div class="settings" role="dialog" aria-modal="true"
        aria-labelledby="settings-title" tabindex="-1">
        <div class="settings__head">
          <h2 class="settings__title" id="settings-title">Réglages</h2>
          <button class="settings__close" type="button"
            aria-label="Fermer les réglages" data-settings-close>×</button>
        </div>

        <div class="settings__scroll">
          <div class="settings-group">
            <h3 class="settings-group__title">Thème</h3>

            <div class="theme-row">
              <div class="theme-swatches" role="radiogroup" aria-label="Couleur du thème">
                ${swatches}
                <button class="swatch swatch--custom" type="button" role="radio"
                  aria-checked="false" aria-label="Personnaliser" title="Personnaliser"
                  data-palette="custom"
                  style="--swatch-bg:#ffffff;--swatch-accent:#ff8585"></button>
              </div>

              <div class="theme-custom" id="theme-custom" hidden>
                <label class="theme-custom__field">Couleur
                  <input id="custom-accent" type="color" value="#ff8585" aria-label="Couleur d'accent">
                </label>
                <label class="theme-custom__field">Fond
                  <input id="custom-bg" type="color" value="#ffffff" aria-label="Couleur de fond">
                </label>
              </div>
            </div>

            <div class="settings-row">
              <span class="settings-row__label">Langue</span>
              <div class="segmented" role="radiogroup" aria-label="Langue">
                <button class="segmented__item is-active" type="button" role="radio"
                  aria-checked="true" data-lang="fr">FR</button>
                <button class="segmented__item" type="button" role="radio"
                  aria-checked="false" data-lang="en">EN</button>
              </div>
            </div>
          </div>

          <div class="settings-group">
            <h3 class="settings-group__title">Clock</h3>

            <div class="settings-row">
              <label class="settings-row__label" for="clock-size">Taille</label>
              <div class="range">
                <input id="clock-size" type="range" min="80" max="140" step="1" value="100" aria-label="Taille de l'horloge">
                <output id="clock-size-value" for="clock-size">100%</output>
              </div>
            </div>

            <div class="settings-row">
              <label class="settings-row__label" for="clock-radius">Arrondi</label>
              <div class="range">
                <input id="clock-radius" type="range" min="0" max="100" step="1" value="22" aria-label="Arrondi des cartes">
                <output id="clock-radius-value" for="clock-radius">22%</output>
              </div>
            </div>

            <div class="settings-row">
              <span class="settings-row__label">Format 24h</span>
              <label class="switch">
                <input id="display-24h" type="checkbox" checked aria-label="Format 24 heures">
                <span class="switch__track" aria-hidden="true"></span>
              </label>
            </div>

            <div class="settings-row">
              <span class="settings-row__label">Secondes</span>
              <label class="switch">
                <input id="display-seconds" type="checkbox" checked aria-label="Afficher les secondes">
                <span class="switch__track" aria-hidden="true"></span>
              </label>
            </div>

            <div class="settings-row">
              <span class="settings-row__label">Date &amp; jours</span>
              <label class="switch">
                <input id="display-date" type="checkbox" checked aria-label="Afficher la date et les jours">
                <span class="switch__track" aria-hidden="true"></span>
              </label>
            </div>
          </div>

          <div class="settings-group">
            <h3 class="settings-group__title">Pomodoro</h3>

            <div class="preset-row" role="radiogroup" aria-label="Préréglages Pomodoro">
              <button class="preset is-active" type="button" role="radio"
                aria-checked="true" data-preset="classic">
                <strong>25 · 5 · 15</strong>
                <span>Classique</span>
              </button>
              <button class="preset" type="button" role="radio"
                aria-checked="false" data-preset="short">
                <strong>15 · 3 · 9</strong>
                <span>Court</span>
              </button>
              <button class="preset" type="button" role="radio"
                aria-checked="false" data-preset="long">
                <strong>50 · 10 · 30</strong>
                <span>Long</span>
              </button>
            </div>

            <div class="pomodoro-custom">
              ${stepper("Work", "pomo-work", 25, "min", 1, 120)}
              ${stepper("Short break", "pomo-short", 15, "min", 1, 60)}
              ${stepper("Long break", "pomo-long", 5, "min", 1, 60)}
              ${stepper("Sessions", "pomo-sessions", 4, "", 1, 12)}
            </div>
          </div>
        </div>

        <div class="settings__foot">
          <button class="settings__reset" type="button" id="settings-reset">Reset to default</button>
        </div>
      </div>
    </div>
  `;
}

const CUSTOM_VARS = ["--custom-accent", "--custom-bg"];

function clearCustomPalette() {
  CUSTOM_VARS.forEach((name) =>
    document.documentElement.style.removeProperty(name)
  );
}

function applyNamedPalette(name: string) {
  clearCustomPalette();

  if (name === "rose") {
    delete document.documentElement.dataset.palette;
  } else {
    document.documentElement.dataset.palette = name;
  }
}

function applyCustomPalette(accent: string, bg: string) {
  const root = document.documentElement;
  root.dataset.palette = "custom";
  root.style.setProperty("--custom-accent", accent);
  root.style.setProperty("--custom-bg", bg);
}

function selectGroup(container: ParentNode, selector: string, active: Element | null) {
  container.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    const isActive = element === active;
    element.classList.toggle("is-active", isActive);
    element.setAttribute("aria-checked", String(isActive));
  });
}

let initialized = false;

export function initSettingsDrawer() {
  if (initialized) return;
  initialized = true;

  if (!document.getElementById("settings-drawer")) {
    document.body.insertAdjacentHTML("beforeend", SettingsDrawer());
  }

  const drawer = document.getElementById("settings-drawer");
  const panel = drawer?.querySelector<HTMLElement>(".settings");
  if (!drawer || !panel) return;

  const trigger = document.getElementById("settings-toggle");
  const closeButton = drawer.querySelector<HTMLButtonElement>(".settings__close");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lastFocused: HTMLElement | null = null;
  let closeTimer: number | null = null;

  const open = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    drawer.classList.remove("is-closing");
    lastFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    drawer.hidden = false;
    document.body.classList.add("is-drawer-open");
    (closeButton ?? panel).focus();
  };

  const finishClose = () => {
    drawer.hidden = true;
    drawer.classList.remove("is-closing");
    document.body.classList.remove("is-drawer-open");
    lastFocused?.focus();
    closeTimer = null;
  };

  const close = () => {
    if (drawer.hidden || closeTimer !== null) return;

    if (reduceMotion) {
      finishClose();
      return;
    }

    drawer.classList.add("is-closing");
    closeTimer = window.setTimeout(finishClose, 200);
  };

  trigger?.addEventListener("click", open);

  drawer.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-settings-close]")) close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) close();
  });

  /* ---------- Thème ---------- */

  const themeCustom = drawer.querySelector<HTMLElement>("#theme-custom");
  const customAccent = drawer.querySelector<HTMLInputElement>("#custom-accent");
  const customBg = drawer.querySelector<HTMLInputElement>("#custom-bg");

  const selectPalette = (button: HTMLElement) => {
    const name = button.dataset.palette ?? "rose";
    selectGroup(drawer, "[data-palette]", button);

    const isCustom = name === "custom";
    if (themeCustom) themeCustom.hidden = !isCustom;

    if (isCustom) {
      if (customAccent && customBg) {
        applyCustomPalette(customAccent.value, customBg.value);
      }
    } else {
      applyNamedPalette(name);
    }
  };

  drawer.querySelectorAll<HTMLElement>("[data-palette]").forEach((button) => {
    button.addEventListener("click", () => selectPalette(button));
  });

  const syncCustomPalette = () => {
    if (!customAccent || !customBg) return;

    const customButton = drawer.querySelector<HTMLElement>('[data-palette="custom"]');
    customButton?.style.setProperty("--swatch-accent", customAccent.value);
    customButton?.style.setProperty("--swatch-bg", customBg.value);

    if (customButton?.classList.contains("is-active")) {
      applyCustomPalette(customAccent.value, customBg.value);
    }
  };

  customAccent?.addEventListener("input", syncCustomPalette);
  customBg?.addEventListener("input", syncCustomPalette);

  /* ---------- Langue ---------- */

  drawer.querySelectorAll<HTMLElement>("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => selectGroup(drawer, "[data-lang]", button));
  });

  /* ---------- Clock ---------- */

  const sizeInput = drawer.querySelector<HTMLInputElement>("#clock-size");
  const sizeValue = drawer.querySelector<HTMLOutputElement>("#clock-size-value");
  const radiusInput = drawer.querySelector<HTMLInputElement>("#clock-radius");
  const radiusValue = drawer.querySelector<HTMLOutputElement>("#clock-radius-value");
  const format24Input = drawer.querySelector<HTMLInputElement>("#display-24h");
  const secondsInput = drawer.querySelector<HTMLInputElement>("#display-seconds");
  const dateInput = drawer.querySelector<HTMLInputElement>("#display-date");

  const syncClockControls = () => {
    const { clock } = getSettings();

    if (sizeInput) sizeInput.value = String(clock.size);
    if (sizeValue) sizeValue.textContent = `${clock.size}%`;
    if (radiusInput) radiusInput.value = String(clock.radius);
    if (radiusValue) radiusValue.textContent = `${clock.radius}%`;
    if (format24Input) format24Input.checked = clock.format24;
    if (secondsInput) secondsInput.checked = clock.showSeconds;
    if (dateInput) dateInput.checked = clock.showDate;
  };

  sizeInput?.addEventListener("input", () => {
    const size = Number(sizeInput.value);
    if (sizeValue) sizeValue.textContent = `${size}%`;
    updateClockSettings({ size });
  });

  radiusInput?.addEventListener("input", () => {
    const radius = Number(radiusInput.value);
    if (radiusValue) radiusValue.textContent = `${radius}%`;
    updateClockSettings({ radius });
  });

  format24Input?.addEventListener("change", () => {
    updateClockSettings({ format24: format24Input.checked });
  });

  secondsInput?.addEventListener("change", () => {
    updateClockSettings({ showSeconds: secondsInput.checked });
  });

  dateInput?.addEventListener("change", () => {
    updateClockSettings({ showDate: dateInput.checked });
  });

  /* ---------- Pomodoro ---------- */

  const pomodoro = {
    work: drawer.querySelector<HTMLOutputElement>("#pomo-work"),
    short: drawer.querySelector<HTMLOutputElement>("#pomo-short"),
    long: drawer.querySelector<HTMLOutputElement>("#pomo-long"),
    sessions: drawer.querySelector<HTMLOutputElement>("#pomo-sessions"),
  };

  const syncPresetState = () => {
    const { work, short, long } = getSettings().pomodoro;

    drawer.querySelectorAll<HTMLElement>("[data-preset]").forEach((button) => {
      const preset = PRESETS[button.dataset.preset ?? ""];
      const active =
        !!preset &&
        preset.work === work &&
        preset.short === short &&
        preset.long === long;

      button.classList.toggle("is-active", active);
      button.setAttribute("aria-checked", String(active));
    });
  };

  const syncPomodoroControls = () => {
    const { work, short, long, sessions } = getSettings().pomodoro;

    if (pomodoro.work) pomodoro.work.textContent = String(work);
    if (pomodoro.short) pomodoro.short.textContent = String(short);
    if (pomodoro.long) pomodoro.long.textContent = String(long);
    if (pomodoro.sessions) pomodoro.sessions.textContent = String(sessions);

    syncPresetState();
  };

  drawer.querySelectorAll<HTMLElement>("[data-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const preset = PRESETS[button.dataset.preset ?? ""];
      if (!preset) return;

      updatePomodoroSettings(preset);
      syncPomodoroControls();
    });
  });

  drawer.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;
      if (!target) return;

      const output = drawer.querySelector<HTMLOutputElement>(`#${target}`);
      if (!output) return;

      const step = Number(button.dataset.step);
      const min = Number(button.dataset.min ?? 1);
      const max = Number(button.dataset.max ?? 999);
      const next = Math.min(max, Math.max(min, Number(output.textContent) + step));
      output.textContent = String(next);

      if (target === "pomo-work") updatePomodoroSettings({ work: next });
      else if (target === "pomo-short") updatePomodoroSettings({ short: next });
      else if (target === "pomo-long") updatePomodoroSettings({ long: next });
      else if (target === "pomo-sessions") {
        updatePomodoroSettings({ sessions: next });
      }

      syncPresetState();
    });
  });

  syncClockControls();
  syncPomodoroControls();

  /* ---------- Reset ---------- */

  const reset = () => {
    const rose = drawer.querySelector<HTMLElement>('[data-palette="rose"]');
    if (rose) selectPalette(rose);

    const customButton = drawer.querySelector<HTMLElement>('[data-palette="custom"]');
    if (customAccent) customAccent.value = "#ff8585";
    if (customBg) customBg.value = "#ffffff";
    customButton?.style.setProperty("--swatch-accent", "#ff8585");
    customButton?.style.setProperty("--swatch-bg", "#ffffff");
    if (themeCustom) themeCustom.hidden = true;

    const french = drawer.querySelector<HTMLElement>('[data-lang="fr"]');
    if (french) selectGroup(drawer, "[data-lang]", french);

    resetSettings();
    syncClockControls();
    syncPomodoroControls();
  };

  drawer.querySelector("#settings-reset")?.addEventListener("click", reset);
}
