import './style/style.css'
import Navbar from "./components/Navbar";

import Clock from "./pages/Clock";
import Checklist from "./pages/Checklist";
import Pomodoro from "./pages/Pomodoro";
import Timer from "./pages/Timer";
import { initClock } from "./utils/clock";
import { initPomodoro } from "./utils/pomodoro";
import { addItem, clearDone, initTodo, removeItem, toggleIsDone } from "./utils/check";
import CountDown from './pages/CountDown';
import { initTimer } from './utils/timer';
import { initCountDown } from './utils/count';

type Pages = "clock" | "checklist" | "pomodoro" | "timer" | "countdown";

const pages: Record<Pages, () => string> = {
  clock: Clock,
  checklist: Checklist,
  pomodoro: Pomodoro,
  timer: Timer,
  countdown : CountDown
};

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <div class="navBar">
    ${Navbar()}
  </div>
  <main id="content"></main>
`;

let stopClock: (() => void) | null = null;
let stopPomodoro: (() => void) | null = null;
let stopTimer: (() => void) | null = null;
let stopCountDown: (() => void) | null = null;

function navigate(page: Pages) {
  const content = document.querySelector<HTMLElement>("#content")!;

  // cleanup previous page effects if needed
  if (stopClock) {
    stopClock();
    stopClock = null;
  }

  if (stopPomodoro) {
    stopPomodoro();
    stopPomodoro = null;
  }

  if (stopTimer) {
    stopTimer();
    stopTimer = null;
  }

  if (stopCountDown) {
    stopCountDown();
    stopCountDown = null;
  }

  content.innerHTML = pages[page]();

  if (page === "clock") {
    stopClock = initClock();
  }

  if (page === "pomodoro") {
    stopPomodoro = initPomodoro();
  }

  if (page === "timer") {
    stopTimer = initTimer();
  }

  if (page === "countdown") {
    stopCountDown = initCountDown();
  }

  if (page === "checklist") {
    initTodo();

    const input = document.querySelector<HTMLInputElement>("#inputField");
    const submit = document.querySelector<HTMLButtonElement>("#submitButton");
    const clear = document.querySelector<HTMLAnchorElement>(".checklist-clear");
    const list = document.querySelector<HTMLUListElement>("#tasks-lists");

    submit?.addEventListener("click", () => {
      const title = input?.value.trim() ?? "";
      if (!title) return;
      addItem(title);
      if (input) input.value = "";
    });

    input?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const title = input.value.trim();
      if (!title) return;
      addItem(title);
      input.value = "";
    });

    clear?.addEventListener("click", (event) => {
      event.preventDefault();
      clearDone();
    });

    list?.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      const item = target.closest<HTMLElement>(".tasks__item");
      if (!item) return;

      const id = Number(item.dataset.id);
      if (Number.isNaN(id)) return;

      if (target.closest(".tasks__remove")) {
        removeItem(id);
        return;
      }

      if (target.closest(".tasks__box") || target.closest(".tasks__label")) {
        toggleIsDone(id);
      }
    });
  }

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
