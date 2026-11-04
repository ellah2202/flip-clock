import './style.css'
import { setDays, setHours } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section>
  <div>
    <p id="days"></p>
    <p id="months"></p>
    <p>
      <span id="hours"></span>
      <span id="minutes"></span>
      <span id="secondes"></span>
    </p>
    <p id="period"></p>
  </div>
</section>

`
const pday = document.querySelector<HTMLParagraphElement>('#days')
const pmonths = document.querySelector<HTMLParagraphElement>('#months')
const phours = document.querySelector<HTMLSpanElement>('#hours')
const pminutes = document.querySelector<HTMLSpanElement>('#minutes')
const psecondes = document.querySelector<HTMLSpanElement>('#secondes')

setDays(pday, pmonths)
setHours(phours, pminutes, psecondes)
