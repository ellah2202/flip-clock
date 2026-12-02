
document.querySelector<HTMLElement>('.header')!.innerHTML = `
    <div>
        <img src="./src/assets/icon/clock.svg" alt="Logo" class='icon logo'>
        <p>FifieCLock</p>
    </div>
    <nav>
        <a href="#">
            <img src="./src/assets/icon/moon.svg" class='icon ' alt="dark-mode-icon">
        </a>
        <a href="#">
            <img src="./src/assets/icon/settings.svg" class='icon ' alt="settings-icon">
        </a>
        <a href="#">
            <img src="./src/assets/icon/fullscreen.svg" class='icon ' alt="fullscreen-icon">
        </a>
    </nav>
`;
