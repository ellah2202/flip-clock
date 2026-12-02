import './style/style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section>
  <div>
    <p id="days"></p>
    <p id="dates"></p>
    <p id="months"></p>
    <p id="times">
      <span id="hours"></span>
      <span id="minutes"></span>
      <span id="secondes"></span>
    </p>
    <p id="period"></p>
  </div>
</section>
`

import('./utils/counter.ts')

