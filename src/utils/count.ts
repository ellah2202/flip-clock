import { setFlipEffect } from "./tools";

class TimeRemained {
    days    : string;
    hours   : string;
    minutes : string;
    seconds : string;

    constructor (days, hours, minutes, seconds) {
        this.days    = days;
        this.hours   = hours;
        this.minutes = minutes;
        this.seconds = seconds;
    }
}

export function countdown(t_year: number, t_month: number, t_date: number, t_hours: number, t_minutes: number) {
    const target = new Date(t_year, t_month, t_date, t_hours, t_minutes, 0, 0).getTime();
    const remaining = target - Date.now();

    if (remaining <= 0) return (new TimeRemained(0, 0, 0, 0));

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining / 3600000) % 24);
    const minutes = Math.floor((remaining / 60000) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    return (new TimeRemained(days, hours, minutes, seconds));
}

//setFlipEffect for everything


