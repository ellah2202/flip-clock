import logoMarkup from "./assets/logo.svg?raw";
import moonUrl from "./assets/icon/moon.svg";
import sunUrl from "./assets/icon/sun.svg?no-inline";
import settingsUrl from "./assets/icon/settings.svg";
import fullscreenUrl from "./assets/icon/fullscreen.svg";
import { initSettingsDrawer } from "./components/SettingDrawer";

// Le logo est injecté en SVG inline pour que ses couleurs suivent le thème.
const themedLogo = logoMarkup
  .replace(/<metadata[\s\S]*?<\/metadata>/i, "")
  .replaceAll("#FF8485", "var(--accent)")
  .replaceAll("#FED9D9", "var(--card)")
  .replaceAll("#3C3C46", "var(--ink)")
  .replaceAll("#3D3D47", "var(--ink)")
  .replaceAll("#29282E", "var(--ink)")
  .replace("<svg ", '<svg class="brand__logo" aria-hidden="true" focusable="false" ');

document.querySelector<HTMLElement>('.header')!.innerHTML = `
    <a class="brand" href="#" aria-label="FifieClock">
      ${themedLogo}
      <span class="brand__name">FifieClock</span>
    </a>

    <div class="tools" aria-label="Outils">
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Mode sombre">
            <span id="theme-icon" class="icon-mask" style="--icon-src: url('${moonUrl}')" aria-hidden="true"></span>
        </button>
        <button class="icon-btn" id="settings-toggle" type="button" aria-label="Réglages" aria-haspopup="dialog" aria-controls="settings-drawer">
            <span class="icon-mask" style="--icon-src: url('${settingsUrl}')" aria-hidden="true"></span>
        </button>
        <button class="icon-btn" id="fullscreen-toggle" type="button" aria-label="Plein écran">
            <span class="icon-mask" style="--icon-src: url('${fullscreenUrl}')" aria-hidden="true"></span>
        </button>
    </div>
`;

initSettingsDrawer();

const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle");
const themeIcon = document.querySelector<HTMLElement>("#theme-icon");
const fullscreenToggle = document.querySelector<HTMLButtonElement>("#fullscreen-toggle");

function applyTheme(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (themeIcon) {
    const iconUrl = theme === "dark" ? sunUrl : moonUrl;
    themeIcon.style.setProperty("--icon-src", `url('${iconUrl}')`);
  }

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Mode clair" : "Mode sombre"
    );
  }
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(
  savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : prefersDark
      ? "dark"
      : "light"
);

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// Sur mobile, le paysage n'est imposé par le navigateur qu'en plein écran.
// Quand le navigateur refuse (iOS Safari), la rotation CSS assure le paysage.
async function lockLandscape() {
  const orientation = screen.orientation;

  if (typeof orientation?.lock !== "function") return;

  try {
    await orientation.lock("landscape");
  } catch {
    /* verrou d'orientation non supporté ici */
  }
}

fullscreenToggle?.addEventListener("click", async () => {
  try {
    const content = document.querySelector<HTMLElement>("#content");

    if (!document.fullscreenElement) {
      await content?.requestFullscreen();
      await lockLandscape();
    } else {
      await document.exitFullscreen();
      screen.orientation?.unlock?.();
    }
  } catch (error) {
    console.error("Fullscreen error:", error);
  }
});
