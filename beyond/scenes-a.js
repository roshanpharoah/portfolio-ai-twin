// BEYOND THE CODE — miniature scenes 01–03
export const scenesA = {
  1: `
  <svg class="btc-art btc-s1" viewBox="0 0 640 620" role="img" aria-label="A tiny explorer stands on a small ringed planet, surrounded by floating question marks and geometric objects">
    <defs>
      <radialGradient id="btc-p1" cx="34%" cy="27%" r="74%">
        <stop offset="0%" stop-color="#f3feff"/>
        <stop offset="30%" stop-color="#a5f3fc"/>
        <stop offset="65%" stop-color="#4cc9e0"/>
        <stop offset="100%" stop-color="#3946a0"/>
      </radialGradient>
      <radialGradient id="btc-h1">
        <stop offset="0%" stop-color="#22d3ee" stop-opacity=".2"/>
        <stop offset="52%" stop-color="#6366f1" stop-opacity=".075"/>
        <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <g class="btc-s1-orbits">
      <ellipse class="s-line s-faint" cx="320" cy="400" rx="238" ry="128" transform="rotate(-13 320 400)" stroke-dasharray="2 10"/>
      <ellipse class="s-line s-faint" cx="320" cy="400" rx="292" ry="176" transform="rotate(18 320 400)" stroke-dasharray="1 16" opacity=".55"/>
      <path class="s-line s-faint" d="M74 208h16M82 200v16M552 500h15M559 493v15" opacity=".55"/>
    </g>

    <g class="btc-s1-questions">
      <g transform="translate(148 205)"><g class="btc-bob" style="--d:0s"><text font-size="56" font-weight="500" fill="var(--btc-scene-a)" opacity=".78" dominant-baseline="middle" text-anchor="middle">?</text></g></g>
      <g transform="translate(494 180)"><g class="btc-bob" style="--d:1.1s"><text font-size="38" font-weight="500" fill="var(--btc-scene-b)" opacity=".62" dominant-baseline="middle" text-anchor="middle">?</text></g></g>
      <g transform="translate(130 454)"><g class="btc-bob" style="--d:2.1s"><text font-size="30" font-weight="500" fill="var(--btc-scene-b)" opacity=".46" dominant-baseline="middle" text-anchor="middle">?</text></g></g>
      <g transform="translate(530 404)"><g class="btc-bob" style="--d:.7s"><text font-size="46" font-weight="500" fill="var(--btc-scene-a)" opacity=".5" dominant-baseline="middle" text-anchor="middle">?</text></g></g>
      <g transform="translate(438 102)"><circle class="f-c" r="2.4" opacity=".8"/></g>
      <g transform="translate(196 522)"><circle class="f-a" r="1.8" opacity=".7"/></g>
    </g>

    <g class="btc-s1-links">
      <path pathLength="1" class="s-line s-a s-faint" style="--d:.35s" d="M376 330 C420 296 452 252 478 218" opacity=".45"/>
      <path pathLength="1" class="s-line s-b s-faint" style="--d:.55s" d="M384 366 C430 356 458 382 492 398" opacity=".4"/>
      <path pathLength="1" class="s-line s-b s-faint" style="--d:.7s" d="M258 356 C218 390 178 430 152 456" opacity=".35"/>
    </g>

    <g class="btc-s1-objects">
      <g transform="translate(486 216)">
        <g class="btc-react" style="--d:.15s">
          <rect x="-25" y="-25" width="50" height="50" rx="10" class="s-line s-strong f-paper"/>
          <path class="s-line s-a" d="M-10 7 L0 -11 L10 7 Z"/>
          <circle cx="14" cy="-13" r="2.4" class="f-a"/>
        </g>
      </g>
      <g transform="translate(492 404)">
        <g class="btc-react" style="--d:1.2s">
          <circle r="25" class="s-line s-strong"/>
          <ellipse class="s-line s-c" rx="36" ry="10" transform="rotate(-22)"/>
          <circle cx="30" cy="-17" r="3.1" class="f-c"/>
        </g>
      </g>
      <g transform="translate(142 468)">
        <g class="btc-react" style="--d:2s">
          <path class="s-line s-strong f-paper" d="M0 -25 L24 12 L-24 12 Z"/>
          <circle cx="0" cy="1" r="3" class="f-b"/>
        </g>
      </g>
      <g transform="translate(516 294)">
        <g class="btc-react" style="--d:2.8s">
          <path class="s-line s-a" d="M0 -13 L4 -4 L13 0 L4 4 L0 13 L-4 4 L-13 0 L-4 -4 Z"/>
        </g>
      </g>
    </g>

    <g transform="translate(320 402)">
      <circle r="138" fill="url(#btc-h1)"/>
      <g class="btc-float-big">
        <circle r="66" fill="url(#btc-p1)" stroke="rgba(224,251,255,.42)" stroke-width="1.3"/>
        <path class="s-line" d="M-45 -15 C-23 -43 15 -47 42 -21" stroke="rgba(255,255,255,.32)"/>
        <path class="s-line" d="M-52 19 C-19 2 24 4 52 24" stroke="rgba(8,28,52,.27)"/>
        <path class="s-line" d="M-30 -37 C-18 -26 -11 -18 -4 -6" stroke="rgba(255,255,255,.2)"/>
        <circle cx="-23" cy="17" r="4" fill="rgba(255,255,255,.55)"/>
        <circle cx="28" cy="-34" r="2.5" fill="rgba(255,255,255,.42)"/>
        <circle cx="-41" cy="-27" r="1.8" fill="rgba(255,255,255,.36)"/>
        <ellipse class="s-line s-a" rx="102" ry="24" transform="rotate(-17)" stroke-width="1.7"/>
        <circle cx="-87" cy="37" r="3.6" class="f-c"/>
      </g>

      <g class="btc-walker-anim">
        <g transform="translate(-27 -63)">
          <ellipse cx="2" cy="4" rx="15" ry="3.4" fill="rgba(0,0,0,.24)"/>
          <path class="s-character-limb" d="M-9 -15 L-11 2 M8 -15 L10 2"/>
          <path class="s-character-body" d="M-14 -46 C-5 -51 8 -51 17 -45 L20 -15 C7 -9 -6 -9 -19 -15 Z"/>
          <path class="s-character-arm" d="M-13 -27 L-22 -16"/>
          <path class="s-scarf" d="M-12 -40 C-3 -34 8 -34 17 -39"/>
          <circle cx="7" cy="-56" r="10" class="s-character-head"/>
          <path class="s-line" d="M-3 -58 C-1 -67 13 -67 17 -57" stroke="var(--btc-line-strong)" fill="none"/>
          <circle cx="11" cy="-57" r="1.1" fill="rgba(15,23,42,.72)"/>
          <circle cx="20" cy="-27" r="5.2" fill="rgba(242,202,145,.9)"/>
          <path class="s-line" d="M18 -30 q5 3 0 6" stroke="rgba(80,52,17,.5)" stroke-width="1"/>
        </g>
      </g>
      <circle data-anchor r="2" class="btc-anchor-dot"/>
      <circle class="btc-land-ring" r="80"/>
    </g>
  </svg>`,

  2: `
  <svg class="btc-art btc-s2" viewBox="0 0 640 620" role="img" aria-label="Floating geometric forms gradually connect into a small computational network">
    <defs>
      <radialGradient id="btc-h2">
        <stop offset="0%" stop-color="#818cf8" stop-opacity=".2"/>
        <stop offset="60%" stop-color="#22d3ee" stop-opacity=".055"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <g>
      <ellipse class="s-line s-faint" cx="326" cy="330" rx="248" ry="152" transform="rotate(12 326 330)" stroke-dasharray="1 13"/>
      <path class="s-line s-faint" d="M82 156h15M89 149v15M548 482h13M554 476v13" opacity=".5"/>
    </g>

    <g class="btc-s2-wires">
      <path pathLength="1" class="s-line s-faint btc-wire" style="--d:.05s" d="M168 392 C206 353 250 324 298 320"/>
      <path pathLength="1" class="s-line s-faint btc-wire" style="--d:.17s" d="M181 227 C226 246 270 281 298 315"/>
      <path pathLength="1" class="s-line s-faint btc-wire" style="--d:.28s" d="M460 186 C430 232 394 279 362 309"/>
      <path pathLength="1" class="s-line s-faint btc-wire" style="--d:.4s" d="M514 369 C471 355 425 346 364 345"/>
      <path pathLength="1" class="s-line s-faint btc-wire" style="--d:.52s" d="M390 474 C383 428 367 387 348 359"/>
      <path pathLength="1" class="s-line s-a btc-wire" style="--d:.62s" d="M168 392 C232 414 306 408 356 372" opacity=".55"/>
      <path pathLength="1" class="s-line s-b btc-wire" style="--d:.72s" d="M181 227 C254 184 358 177 446 202" opacity=".45"/>
      <path pathLength="1" class="s-line s-c btc-wire" style="--d:.8s" d="M390 474 C446 442 484 408 506 380" opacity=".5"/>
    </g>

    <g transform="translate(320 332)">
      <circle r="126" fill="url(#btc-h2)"/>
      <g class="btc-core">
        <circle r="55" fill="rgba(129,140,248,.055)" stroke="var(--btc-line)" stroke-width="1.2"/>
        <circle r="31" class="s-line s-strong"/>
        <ellipse class="s-line s-a" rx="58" ry="15" transform="rotate(-24)" stroke-width="1.6"/>
        <circle r="8" class="f-b"/>
        <circle r="3" class="f-ink"/>
        <g class="btc-mini-orbit">
          <circle cx="45" cy="-28" r="4.2" class="f-a"/>
          <circle cx="45" cy="-28" r="8" fill="none" stroke="var(--btc-scene-a)" stroke-width=".8" opacity=".4"/>
        </g>
      </g>
      <circle data-anchor r="2" class="btc-anchor-dot"/>
    </g>

    <g class="btc-s2-nodes">
      <g transform="translate(168 392)"><g class="btc-node" style="--d:.1s">
        <rect x="-24" y="-24" width="48" height="48" rx="9" class="s-line s-strong f-paper" transform="rotate(-12)"/>
        <path class="s-line s-a" d="M-8 7 L0 -8 L8 7" transform="rotate(-12)"/>
      </g></g>
      <g transform="translate(181 227)"><g class="btc-node" style="--d:.28s">
        <circle r="28" class="s-line s-strong f-paper"/>
        <path class="s-line s-b" d="M-9 8 L0 -9 L9 8 Z"/>
      </g></g>
      <g transform="translate(460 186)"><g class="btc-node" style="--d:.42s">
        <path class="s-line s-strong f-paper" d="M0 -26 L23 -13 L23 13 L0 26 L-23 13 L-23 -13 Z"/>
        <circle r="4" class="f-c"/>
      </g></g>
      <g transform="translate(514 369)"><g class="btc-node" style="--d:.56s">
        <rect x="-21" y="-21" width="42" height="42" rx="6" class="s-line s-strong f-paper" transform="rotate(45)"/>
        <circle r="4.4" class="f-a"/>
      </g></g>
      <g transform="translate(390 474)"><g class="btc-node" style="--d:.7s">
        <circle r="23" class="s-line s-strong f-paper"/>
        <path class="s-line s-c" d="M-8 0 H8 M0 -8 V8"/>
      </g></g>
    </g>

    <g class="btc-s2-halos" opacity=".65">
      <g transform="translate(168 392)"><circle class="btc-node-halo" r="36" fill="none" stroke="var(--btc-scene-a)" stroke-width="1"/></g>
      <g transform="translate(181 227)"><circle class="btc-node-halo" r="40" fill="none" stroke="var(--btc-scene-b)" stroke-width="1" style="--d:.8s"/></g>
      <g transform="translate(514 369)"><circle class="btc-node-halo" r="34" fill="none" stroke="var(--btc-scene-a)" stroke-width="1" style="--d:1.4s"/></g>
    </g>

    <g class="btc-s2-blips">
      <circle class="f-a btc-blip" style="--d:.4s" cx="226" cy="352" r="2.3"/>
      <circle class="f-b btc-blip" style="--d:1.6s" cx="422" cy="218" r="2"/>
      <circle class="f-c btc-blip" style="--d:2.4s" cx="432" cy="410" r="2.4"/>
    </g>
  </svg>`,

  3: `
  <svg class="btc-art btc-s3" viewBox="0 0 640 620" role="img" aria-label="Floating data blocks settle into a connected structure, turning ideas into a working system">
    <defs>
      <radialGradient id="btc-h3">
        <stop offset="0%" stop-color="#34d399" stop-opacity=".16"/>
        <stop offset="60%" stop-color="#22d3ee" stop-opacity=".05"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <g>
      <path class="s-line s-faint" d="M92 132 H548 M92 132 V492" stroke-dasharray="1 10" opacity=".5"/>
      <path class="s-line s-faint" d="M92 492 H548 M548 132 V492" stroke-dasharray="1 10" opacity=".5"/>
      <path class="s-line s-faint" d="M86 136 h12 M86 488 h12 M544 136 h12 M544 488 h12" opacity=".65"/>
      <ellipse class="s-line s-faint" cx="350" cy="330" rx="236" ry="144" transform="rotate(-9 350 330)" stroke-dasharray="1 14" opacity=".55"/>
    </g>

    <g transform="translate(328 336)">
      <circle r="120" fill="url(#btc-h3)"/>
    </g>

    <g class="btc-s3-slots" opacity=".38">
      <rect x="206" y="220" width="86" height="64" rx="11" class="s-line" stroke-dasharray="3 6"/>
      <rect x="206" y="298" width="86" height="64" rx="11" class="s-line" stroke-dasharray="3 6"/>
      <rect x="206" y="376" width="86" height="64" rx="11" class="s-line" stroke-dasharray="3 6"/>
      <rect x="314" y="336" width="70" height="56" rx="9" class="s-line" stroke-dasharray="3 6"/>
    </g>

    <g class="btc-s3-blocks">
      <g transform="translate(249 252)">
        <g class="btc-block" style="--dx:-74px;--dy:-92px;--r:-13deg;--d:.05s">
          <rect x="-43" y="-32" width="86" height="64" rx="11" class="s-line s-strong f-paper"/>
          <path class="s-line s-a" d="M-28 -13 H5 M-28 0 H14 M-28 13 H-2" opacity=".8"/>
          <circle cx="27" cy="-17" r="3.2" class="f-a"/>
        </g>
      </g>
      <g transform="translate(249 330)">
        <g class="btc-block" style="--dx:-120px;--dy:-18px;--r:9deg;--d:.18s">
          <rect x="-43" y="-32" width="86" height="64" rx="11" class="s-line s-strong f-paper"/>
          <circle cx="-22" cy="-11" r="5" class="s-line s-b"/>
          <path class="s-line s-b" d="M-5 -12 H20 M-22 4 H16 M-22 16 H2" opacity=".8"/>
          <circle cx="27" cy="16" r="2.7" class="f-b"/>
        </g>
      </g>
      <g transform="translate(249 408)">
        <g class="btc-block" style="--dx:-48px;--dy:86px;--r:14deg;--d:.32s">
          <rect x="-43" y="-32" width="86" height="64" rx="11" class="s-line s-strong f-paper"/>
          <path class="s-line s-c" d="M-24 -12 h16 v16 h16 M8 8 h16 M-24 12 h8" opacity=".85"/>
          <circle cx="-12" cy="-12" r="2.5" class="f-c"/>
        </g>
      </g>
      <g transform="translate(349 364)">
        <g class="btc-block" style="--dx:82px;--dy:44px;--r:8deg;--d:.45s">
          <rect x="-35" y="-28" width="70" height="56" rx="9" class="s-line s-strong f-paper"/>
          <circle cx="-14" cy="-7" r="4.4" class="f-c"/>
          <path class="s-line s-c" d="M-2 -8 H18 M-14 7 H12 M-14 17 H2" opacity=".75"/>
        </g>
      </g>
    </g>

    <g class="btc-s3-lattice">
      <g transform="translate(432 250)"><circle class="btc-structure-pulse" r="26" fill="none" stroke="var(--btc-scene-a)" stroke-width="1" opacity=".45"/></g>
      <g transform="translate(508 314)"><circle class="btc-structure-pulse" r="36" fill="none" stroke="var(--btc-scene-b)" stroke-width="1" opacity=".38" style="animation-delay:1.1s"/></g>
      <g transform="translate(438 470)"><circle class="btc-structure-pulse" r="24" fill="none" stroke="var(--btc-scene-c)" stroke-width="1" opacity=".4" style="animation-delay:2s"/></g>

      <g class="btc-wire" style="--d:1s">
        <path pathLength="1" class="s-line s-strong" d="M292 284 C330 264 374 250 406 246"/>
        <path pathLength="1" class="s-line s-strong" d="M292 330 C356 320 432 312 472 312"/>
        <path pathLength="1" class="s-line s-strong" d="M292 408 C338 420 390 446 414 462"/>
        <path pathLength="1" class="s-line s-faint" d="M432 276 L484 288 M432 224 L432 250 M532 330 L504 318 M508 348 L452 366 M438 446 L400 420"/>
      </g>

      <g transform="translate(432 250)">
        <rect x="-14" y="-14" width="28" height="28" rx="6" class="s-line s-a f-paper" transform="rotate(45)"/>
        <circle r="3.2" class="f-a"/>
      </g>
      <g transform="translate(508 314)">
        <circle r="22" class="s-line s-strong f-paper"/>
        <path class="s-line s-b" d="M-7 7 L0 -8 L7 7 Z"/>
      </g>
      <g transform="translate(438 470)">
        <circle r="12" class="s-line s-c f-paper"/>
        <circle r="20" fill="none" stroke="var(--btc-scene-c)" stroke-width=".8" opacity=".35"/>
      </g>
    </g>

    <g class="btc-s3-bridge">
      <path pathLength="1" class="s-line s-a btc-wire" style="--d:1.45s" d="M300 348 C318 342 332 338 344 336"/>
      <circle cx="350" cy="336" r="4" class="f-a btc-block-port"/>
      <circle cx="382" cy="342" r="2.2" class="f-c btc-block-port" style="--d:1.2s"/>
      <circle cx="410" cy="330" r="1.8" class="f-b btc-block-port" style="--d:2s"/>
    </g>

    <g transform="translate(330 336)"><circle data-anchor r="2" class="btc-anchor-dot"/></g>
  </svg>`
};
