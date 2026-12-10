import logoUrl from "./assets/logo.png";
import moonUrl from "./assets/icon/moon.svg";
import sunUrl from "./assets/icon/sun.svg";
import settingsUrl from "./assets/icon/settings.svg";
import fullscreenUrl from "./assets/icon/fullscreen.svg";
import { initSettingsDrawer } from "./components/SettingDrawer";

document.querySelector<HTMLElement>('.header')!.innerHTML = `
    <a class="brand" href="#" aria-label="FifieClock">
      <img  class="brand__logo" src="${logoUrl}" alt="Logo" class='icon'>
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
applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

fullscreenToggle?.addEventListener("click", async () => {
  try {
    const content = document.querySelector<HTMLElement>("#content");

    if (!document.fullscreenElement) {
      await content?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    console.error("Fullscreen error:", error);
  }
});
