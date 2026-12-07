import './style/style.css'
import Navbar from "./components/Navbar";

import Clock from "./pages/Clock";
import Checklist from "./pages/Checklist";
import Pomodoro from "./pages/Pomodoro";
import Timer from "./pages/Timer";
import { initClock } from "./utils/clock";
import { initTodo } from './utils/check';

type Pages = "clock" | "checklist" | "pomodoro" | "timer";

const pages: Record<Pages, () => string> = {
  clock: Clock,
  checklist: Checklist,
  pomodoro: Pomodoro,
  timer: Timer,
};

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <div class="navBar">
    ${Navbar()}
  </div>
  <main id="content"></main>
`;

let stopClock: (() => void) | null = null;

function navigate(page: Pages) {
  const content = document.querySelector<HTMLElement>("#content")!;

  // cleanup previous page effects if needed
  if (stopClock) {
    stopClock();
    stopClock = null;
  }

  content.innerHTML = pages[page]();

  if (page === "clock") {
    stopClock = initClock();
  }

  initTodo();

  document.querySelectorAll(".dock__item").forEach((item) => {
    const link = item as HTMLAnchorElement;
    const isActive = link.dataset.page === page;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

document.querySelector(".dock")!.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const link = target.closest<HTMLAnchorElement>("[data-page]");
  if (!link) return;
  event.preventDefault();
  const page = link.dataset.page as Pages;
  navigate(page);
  window.location.hash = page;
});

const initialPage = (window.location.hash.slice(1) || "clock") as Pages;
navigate(pages[initialPage] ? initialPage : "clock");
