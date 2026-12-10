import logoUrl from "./assets/logo.png";
import moonUrl from "./assets/icon/moon.svg";
import sunUrl from "./assets/icon/sun.svg";
import settingsUrl from "./assets/icon/settings.svg";
import fullscreenUrl from "./assets/icon/fullscreen.svg";

document.querySelector<HTMLElement>('.header')!.innerHTML = `
    <a class="brand" href="#" aria-label="FifieClock">
      <img  class="brand__logo" src="${logoUrl}" alt="Logo" class='icon'>
      <span class="brand__name">FifieClock</span>
    </a>

    <div class="tools" aria-label="Outils">
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Mode sombre">
            <img id="theme-icon" src="${moonUrl}" class='icon ' alt="theme-icon">
        </button>
        <button class="icon-btn" type="button" aria-label="Réglages">
            <img src="${settingsUrl}" class='icon ' alt="settings-icon">
        </button>
        <button class="icon-btn" id="fullscreen-toggle" type="button" aria-label="Plein écran">
            <img src="${fullscreenUrl}" class='icon ' alt="fullscreen-icon">
        </button>
    </div>
`;

const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle");
const themeIcon = document.querySelector<HTMLImageElement>("#theme-icon");
const fullscreenToggle = document.querySelector<HTMLButtonElement>("#fullscreen-toggle");

function applyTheme(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (themeIcon) {
    themeIcon.src = theme === "dark" ? sunUrl : moonUrl;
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
