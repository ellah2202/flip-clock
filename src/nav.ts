
document.querySelector<HTMLElement>(".navBar")!.innerHTML = `
    <nav class="dock" aria-label="Modes">
        <a class="dock__item is-active" href="#" aria-current="page">
            <img src="./src/assets/icon/clock.svg" alt="Clock Icon" />
            <span>clock</span>
        </a>
        <a class="dock__item" href="#">
            <img src="./src/assets/icon/checkbox.svg" alt="Hourglass Icon" />
            <span>check list</span>
        </a>
        <a class="dock__item" href="#">
            <img src="./src/assets/icon/hourglass.svg" alt="Hourglass Icon" />
            <span>pomodoro</span>
        </a>
        <a class="dock__item" href="#">
            <img src="./src/assets/icon/stopwatch.svg" alt="Stopwatch Icon" />
            <span>timer</span>
        </a>
    </nav>
`;

