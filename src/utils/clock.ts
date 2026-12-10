import { getDays, getMonths, setEffect, setFlipEffect } from "./tools";
import { computed, signal } from "./signals";
import { getSettings } from "./settings";

export function initClock() {
  const now = signal(new Date());

  const hours = computed(() => {
    const value = now.value.getHours();

    if (getSettings().clock.format24) {
      return String(value).padStart(2, "0");
    }

    return String(value % 12 || 12).padStart(2, "0");
  });
  const minutes = computed(() => String(now.value.getMinutes()).padStart(2, "0"));
  const seconds = computed(() => String(now.value.getSeconds()).padStart(2, "0"));
  const date = computed(() => String(now.value.getDate()).padStart(1, "0"));
  const day = computed(() => String(getDays(now.value.getDay())));
  const month = computed(() => String(getMonths(now.value.getMonth())));
  const period = computed(() => (now.value.getHours() < 12 ? "AM" : "PM"));

  const intervalId = setInterval(() => {
    now.value = new Date();
  }, 1000);

  // Force un recalcul immédiat quand un réglage change (format 12/24h, etc.).
  const onSettingsChange = () => {
    now.value = new Date();
  };
  window.addEventListener("settingschange", onSettingsChange);

  setFlipEffect("hours", () => hours.value);
  setFlipEffect("minutes", () => minutes.value);
  setFlipEffect("secondes", () => seconds.value);
  setEffect("days", () => day.value);
  setEffect("dates", () => date.value);
  setEffect("months", () => month.value);
  setEffect("period", () => period.value);

  return () => {
    clearInterval(intervalId);
    window.removeEventListener("settingschange", onSettingsChange);
  };
}
