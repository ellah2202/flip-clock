import { alarm } from "./alarm";
import { setCountDownModalOpen } from "./modal";
import { signal } from "./signals";
import { getById, getDays, getMonths, setFlipEffect } from "./tools";

const STORAGE_KEY = "countdown";

/** Mois (0-indexé, comme `Date`) des fêtes proposées dans le modal. */
const HOLIDAYS: Record<string, { month: number; day: number }> = {
    christmas: { month: 11, day: 25 },
    newyear: { month: 0, day: 1 },
    valentine: { month: 1, day: 14 },
    halloween: { month: 9, day: 31 },
};

class TimeRemained {
    days    : number;
    hours   : number;
    minutes : number;
    seconds : number;

    constructor (days: number, hours: number, minutes: number, seconds: number) {
        this.days    = days;
        this.hours   = hours;
        this.minutes = minutes;
        this.seconds = seconds;
    }
}

export function countdown(t_year: number, t_month: number, t_date: number, t_hours: number, t_minutes: number, t_seconds = 0) {
    const target = new Date(t_year, t_month, t_date, t_hours, t_minutes, t_seconds, 0).getTime();
    const remaining = target - Date.now();

    if (remaining <= 0) return (new TimeRemained(0, 0, 0, 0));

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining / 3600000) % 24);
    const minutes = Math.floor((remaining / 60000) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    return (new TimeRemained(days, hours, minutes, seconds));
}

/** Le temps restant jusqu'à un instant donné, en repassant par `countdown`. */
function countdownFrom(timestamp: number) {
    const date = new Date(timestamp);
    return countdown(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        date.getSeconds()
    );
}

function pad(value: number) {
    return String(value).padStart(2, "0");
}

function formatDate(timestamp: number) {
    const date = new Date(timestamp);
    return `${getDays(date.getDay())}, ${date.getDate()} ${getMonths(date.getMonth())} ${date.getFullYear()}`;
}

type SavedCountDown = { target: number; title: string };

function loadSaved(): SavedCountDown | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (typeof parsed?.target !== "number") return null;

        return {
            target: parsed.target,
            title: typeof parsed.title === "string" ? parsed.title : "",
        };
    } catch {
        return null;
    }
}

function save(target: number, title: string) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ target, title }));
}

/** L'instant `hours:minutes` le plus proche encore dans le futur (aujourd'hui ou demain). */
function nextAt(now: Date, hours: number, minutes: number) {
    const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0, 0);
    if (candidate.getTime() > now.getTime()) return candidate.getTime();
    return candidate.setDate(candidate.getDate() + 1);
}

/** Le prochain 1er janvier à minuit : la valeur par défaut du countdown. */
function nextNewYear() {
    const now = new Date();
    const january = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0).getTime();
    return january > now.getTime()
        ? january
        : new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0).getTime();
}

/** La cible par défaut, pour l'affichage statique de la page. */
export function defaultCountDown() {
    const target = nextNewYear();
    return { target, title: "New Year", date: formatDate(target) };
}

/** Traduit les `data-*` d'une entrée de preset en instant cible. */
function resolvePreset(data: DOMStringMap): number | null {
    const now = new Date();

    if (data.quick) {
        const seconds = Number(data.quick);
        return Number.isFinite(seconds) ? Date.now() + seconds * 1000 : null;
    }

    if (data.preset === "today") return nextAt(now, 23, 59);
    if (data.preset === "midnight") return nextAt(now, 0, 0);
    if (data.preset === "noon") return nextAt(now, 12, 0);
    if (data.preset === "evening") return nextAt(now, 18, 0);

    const holiday = data.holiday ? HOLIDAYS[data.holiday] : undefined;
    if (holiday) {
        const year = now.getFullYear();
        const thisYear = new Date(year, holiday.month, holiday.day, 0, 0, 0, 0).getTime();
        return thisYear > now.getTime()
            ? thisYear
            : new Date(year + 1, holiday.month, holiday.day, 0, 0, 0, 0).getTime();
    }

    return null;
}

export function initCountDown() {
    // Un countdown enregistré et encore valide l'emporte, sinon on vise le Nouvel An.
    const saved = loadSaved();
    const useSaved = saved !== null && saved.target > Date.now();
    const fallback = defaultCountDown();

    let target = useSaved && saved ? saved.target : fallback.target;
    let title = useSaved && saved ? saved.title : fallback.title;
    let intervalId: number | null = null;
    let hint: string | null = null;
    let hintTimer: number | null = null;

    const daysLeft = signal("0");
    const hoursLeft = signal("00");
    const minutesLeft = signal("00");
    const secondsLeft = signal("00");

    setFlipEffect("days-left", () => daysLeft.value);
    setFlipEffect("hours-left", () => hoursLeft.value);
    setFlipEffect("minutes-left", () => minutesLeft.value);
    setFlipEffect("secondes-left", () => secondsLeft.value);

    const titleEl = getById("event-title");
    const dateEl = getById("count-date");

    const modal = document.getElementById("count-modal");
    const openBtn = document.getElementById("count-modal-btn");
    const closeBtn = document.getElementById("count-modal-close");
    const form = document.getElementById("count-form");
    const dateInput = document.getElementById("count-date-input") as HTMLInputElement | null;
    const timeInput = document.getElementById("count-time-input") as HTMLInputElement | null;
    const titleInput = document.getElementById("count-title-input") as HTMLInputElement | null;
    const lists = document.querySelectorAll(".count-list");

    const daysRoot = document.getElementById("days-left");
    const hoursRoot = document.getElementById("hours-left");
    let daysLength = 0;

    /**
     * Le champ des jours affiche 1, 2 ou 3 chiffres : la racine du flip est trop
     * étroite par défaut (1.1em) et la police rogne les valeurs longues, donc on
     * l'élargit, et on réduit la taille si la valeur ne tient plus dans la carte.
     */
    function fitDays() {
        if (!daysRoot) return;

        const length = Math.max(1, daysLeft.value.length);
        if (length === daysLength) return;
        daysLength = length;

        // Mesuré sur Megrim : un chiffre occupe au plus ~0.584em, on garde une marge.
        const ratio = 0.62;
        const base = hoursRoot ? parseFloat(getComputedStyle(hoursRoot).fontSize) : 150;
        const card = daysRoot.closest<HTMLElement>(".card");
        const available = Math.max(1, (card?.clientWidth ?? 222) - 10);

        daysRoot.style.width = `${length * ratio}em`;
        daysRoot.style.fontSize = `${Math.min(base, available / (length * ratio))}px`;
    }

    function render() {
        if (titleEl) titleEl.textContent = title;
        if (dateEl) dateEl.textContent = hint ?? formatDate(target);

        const left = countdownFrom(target);
        daysLeft.value = String(left.days);
        hoursLeft.value = pad(left.hours);
        minutesLeft.value = pad(left.minutes);
        secondsLeft.value = pad(left.seconds);
        fitDays();
    }

    /** Un message temporaire, effacé par le prochain tick. */
    function showHint(text: string) {
        hint = text;
        render();
        if (hintTimer !== null) window.clearTimeout(hintTimer);
        hintTimer = window.setTimeout(() => {
            hint = null;
            hintTimer = null;
            render();
        }, 2500);
    }

    function stopInterval() {
        if (intervalId !== null) {
            window.clearInterval(intervalId);
            intervalId = null;
        }
    }

    function startInterval() {
        stopInterval();
        intervalId = window.setInterval(tick, 1000);
    }

    function tick() {
        if (!target) return;

        const finished = Date.now() >= target;
        render();

        if (finished) {
            stopInterval();
            // La sonnerie ne part que si l'utilisateur est encore sur la page.
            alarm.play();
        }
    }

    function applyCountDown(nextTitle: string, nextTarget: number) {
        if (!Number.isFinite(nextTarget) || nextTarget <= Date.now()) {
            showHint("Pick a date in the future");
            return false;
        }

        target = nextTarget;
        title = nextTitle.trim() || "Countdown";

        stopInterval();
        alarm.stop();
        save(target, title);
        render();
        startInterval();
        setCountDownModalOpen(false);
        return true;
    }

    function openModal() {
        const base = target > Date.now() ? new Date(target) : new Date(Date.now() + 3600_000);

        if (dateInput) {
            dateInput.value = `${base.getFullYear()}-${pad(base.getMonth() + 1)}-${pad(base.getDate())}`;
        }
        if (timeInput) {
            timeInput.value = `${pad(base.getHours())}:${pad(base.getMinutes())}`;
        }
        if (titleInput) titleInput.value = title;

        setCountDownModalOpen(true);
        dateInput?.focus();
    }

    const onOpenClick = () => openModal();
    const onCloseClick = () => setCountDownModalOpen(false);
    const onOverlayClick = (event: Event) => {
        if (event.target === modal) setCountDownModalOpen(false);
    };
    const onSubmit = (event: Event) => {
        event.preventDefault();

        if (!dateInput?.value) return;

        const [year, month, day] = dateInput.value.split("-").map(Number);
        const [hours, minutes] = (timeInput?.value || "00:00").split(":").map(Number);
        const timestamp = new Date(year, month - 1, day, hours, minutes, 0, 0).getTime();

        applyCountDown(titleInput?.value ?? "", timestamp);
    };
    const onListClick = (event: Event) => {
        const item = (event.target as HTMLElement).closest<HTMLElement>(
            "li[data-quick], li[data-preset], li[data-holiday]"
        );
        if (!item) return;

        const timestamp = resolvePreset(item.dataset);
        if (timestamp === null) return;

        applyCountDown(item.textContent ?? "", timestamp);
    };

    openBtn?.addEventListener("click", onOpenClick);
    closeBtn?.addEventListener("click", onCloseClick);
    modal?.addEventListener("click", onOverlayClick);
    form?.addEventListener("submit", onSubmit);
    lists.forEach((list) => list.addEventListener("click", onListClick));

    render();
    if (target > Date.now()) startInterval();

    return () => {
        stopInterval();
        alarm.stop();
        if (hintTimer !== null) window.clearTimeout(hintTimer);
        setCountDownModalOpen(false);
        openBtn?.removeEventListener("click", onOpenClick);
        closeBtn?.removeEventListener("click", onCloseClick);
        modal?.removeEventListener("click", onOverlayClick);
        form?.removeEventListener("submit", onSubmit);
        lists.forEach((list) => list.removeEventListener("click", onListClick));
    };
}
