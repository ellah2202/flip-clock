import './style.css'
import { createIcons, 
  Maximize, 
  Moon, 
  Settings, 
  Clock, 
  CircleCheckBig, 
  Timer,
  Hourglass } from 'lucide'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
 <section id="flipclock">
        <div class="header">
            <div class="logo">
                <img src="./logo.png" alt="logo">
                <p>FifieClock</p>
            </div>
            <div class="config">
                <i data-lucide="moon"></i>
                <i data-lucide="settings"></i>
                <i data-lucide="maximize"></i>
            </div>
        </div>
        <div>
            <p id="days"></p>
            <p id="dates"></p>
            <p id="months"></p>
            <p id="times">
            <span id="hours" class=""></span>
            <span id="minutes" class=""></span>
            <span id="secondes" class=""></span>
            </p>
            <p id="period"></p>
        </div>
        <nav>
          <a href="#">
            <i data-lucide="clock"></i> 
            <span>Clock</span>
          </a>
          <a href="#">
            <i data-lucide="circle-check-big"></i>
            <span>Todo list</span>
          </a>
          <a href="#">
            <i data-lucide="timer"></i>
            <span>Timer</span>
          </a>
          <a href="#">
            <i data-lucide="hourglass"></i>
            <span>Pomodoro</span>
          </a>
        </nav>
  </section>
`

createIcons({
  icons: { Moon, Settings, Maximize, Clock, CircleCheckBig, Timer, Hourglass },
})

import('./counter.ts')

