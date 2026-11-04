import { effect, signal } from "./utils/signals"

const sec = signal(0);
const hrs = signal(0);
const min = signal(0);

const secondes = signal<null | HTMLSpanElement>(null)
const hours = signal<null | HTMLSpanElement>(null)
const minutes = signal<null | HTMLSpanElement>(null)

const dd = signal(0)
const mm = signal(0)

const days = signal<null | HTMLParagraphElement>(null)
const months = signal<null | HTMLParagraphElement>(null)

const period = signal<null | HTMLParagraphElement>(null)

export function setPeriod()
{

}

/**Hours  */

export function setHours(pHours : HTMLSpanElement | null, pMinutes : HTMLSpanElement | null, pSecondes : HTMLSpanElement | null)
{
  hours.value = pHours
  minutes.value = pMinutes
  secondes.value = pSecondes
}

effect(() => {
  if (secondes.value)
    secondes.value.innerHTML = `${sec.value}`
  if (hours.value)
    hours.value.innerHTML = `${hrs.value}`
  if (minutes.value)
    minutes.value.innerHTML = `${min.value}`
})

setInterval(() => {
    sec.value = new Date().getSeconds();
    min.value = new Date().getMinutes();
    hrs.value = new Date().getHours();
}, 1000);

/** Days */

export function setDays(pDay: HTMLParagraphElement | null, pMonths : HTMLParagraphElement | null) {
  days.value = pDay
  months.value = pMonths
}

effect(() => {
  // if (days.value)
  //   days.value.innerHTML = `${dateNow.getDate()}`
  // if (months.value)
  // {
  //    const monthsList = ["Jan.", "Feb.", "Mar.", "Avr.", "Mai", "Jun.", "Jul.", "Aut.", "Sep.", "Oct.", "Nov.", "Dec."]
  //   const rlMonths = monthsList[dateNow.getMonth()]
  //   months.value.innerHTML = `${rlMonths}`
  // }
})


