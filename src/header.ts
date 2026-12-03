
document.querySelector<HTMLElement>('.header')!.innerHTML = `
    <a class="brand" href="#" aria-label="FifieClock">
      <img  class="brand__logo" src="./src/assets/logo.png" alt="Logo" class='icon'>
      <span class="brand__name">FifieClock</span>
    </a>

    <nav class="tools" aria-label="Outils">
        <button class="icon-btn" type="button" aria-label="Mode sombre">
            <img src="./src/assets/icon/moon.svg" class='icon ' alt="dark-mode-icon">
        </button>
        <button class="icon-btn" type="button" aria-label="Réglages">
            <img src="./src/assets/icon/settings.svg" class='icon ' alt="settings-icon">
        </button>
        <button class="icon-btn" type="button" aria-label="Plein écran">
            <img src="./src/assets/icon/fullscreen.svg" class='icon ' alt="fullscreen-icon">
        </button>
    </nav>
`;


