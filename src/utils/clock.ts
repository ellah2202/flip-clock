import { getDays, getMonths, setEffect, setFlipEffect } from "./tools";
import { computed, signal } from "./signals";

export function initClock() {
  const now = signal(new Date());

  const hours = computed(() => String(now.value.getHours()).padStart(2, "0"));
  const minutes = computed(() => String(now.value.getMinutes()).padStart(2, "0"));
  const seconds = computed(() => String(now.value.getSeconds()).padStart(2, "0"));
  const date = computed(() => String(now.value.getDate()).padStart(1, "0"));
  const day = computed(() => String(getDays(now.value.getDay())));
  const month = computed(() => String(getMonths(now.value.getMonth())));

  const intervalId = setInterval(() => {
    now.value = new Date();
  }, 1000);

  setFlipEffect("hours", () => hours.value);
  setFlipEffect("minutes", () => minutes.value);
  setFlipEffect("secondes", () => seconds.value);
  setEffect("days", () => day.value);
  setEffect("dates", () => date.value);
  setEffect("months", () => month.value);

  return () => clearInterval(intervalId);
}
