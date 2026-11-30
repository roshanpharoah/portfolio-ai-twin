// BEYOND THE CODE — miniature scenes 04–06
export const scenesB = {
  4: `
  <svg class="btc-art btc-s4" viewBox="0 0 640 620" role="img" aria-label="Two miniature characters share a floating idea that changes as it passes between them">
    <defs>
      <radialGradient id="btc-h4">
        <stop offset="0%" stop-color="#f2ca91" stop-opacity=".16"/>
        <stop offset="58%" stop-color="#22d3ee" stop-opacity=".045"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <g>
      <ellipse class="s-line s-faint" cx="320" cy="320" rx="248" ry="155" transform="rotate(6 320 320)" stroke-dasharray="1 14" opacity=".5"/>
      <path class="s-line s-faint" d="M96 164h14M103 157v14M542 472h14M549 465v14" opacity=".5"/>
    </g>

    <g transform="translate(320 202)">
      <circle r="118" fill="url(#btc-h4)"/>
      <g class="btc-wire" style="--d:.35s">
        <path pathLength="1" class="s-line s-a" d="M-48 28 L36 -24" opacity=".7"/>
        <path pathLength="1" class="s-line s-b" d="M36 -24 L14 65" opacity=".65"/>
        <path pathLength="1" class="s-line s-c" d="M-48 28 L14 65" opacity=".6"/>
        <path pathLength="1" class="s-line s-faint" d="M-75 -31 L-48 28 M67 -61 L36 -24"/>
      </g>
      <g transform="translate(-52 30)"><circle class="btc-node-dot" r="19" fill="none" stroke="var(--btc-scene-a)" stroke-width="1"/><circle r="7" class="f-a"/></g>
      <g transform="translate(38 -25)"><circle class="btc-node-dot" r="23" fill="none" stroke="var(--btc-scene-b)" stroke-width="1" style="--d:1.5s"/><rect x="-7" y="-7" width="14" height="14" rx="3" class="f-b" transform="rotate(45)"/></g>
      <g transform="translate(15 67)"><circle class="btc-node-dot" r="17" fill="none" stroke="var(--btc-scene-c)" stroke-width="1" style="--d:2.6s"/><circle r="5" class="f-c"/></g>
      <circle data-anchor r="2" class="btc-anchor-dot"/>
    </g>

    <g>
      <path class="s-line s-faint" d="M256 376 C302 250 374 250 424 376" stroke-dasharray="2 9" opacity=".5"/>
      <g transform="translate(236 382)">
        <ellipse class="btc-gift-shadow" cx="12" cy="54" rx="32" ry="6" fill="rgba(0,0,0,.2)"/>
        <g class="btc-gift-move">
          <circle class="btc-gift-halo" r="24" fill="none" stroke="var(--btc-scene-a)" stroke-width="1"/>
          <g class="btc-gift-a">
            <rect x="-11" y="-11" width="22" height="22" rx="4" class="f-a" transform="rotate(45)"/>
            <rect x="-16" y="-16" width="32" height="32" rx="6" fill="none" stroke="var(--btc-scene-a)" stroke-width=".7" opacity=".35" transform="rotate(45)"/>
          </g>
          <g class="btc-gift-b">
            <circle r="9" class="f-c"/>
            <circle r="16" fill="none" stroke="var(--btc-scene-c)" stroke-width=".9" opacity=".7"/>
            <circle r="21" fill="none" stroke="var(--btc-scene-c)" stroke-width=".6" opacity=".3"/>
          </g>
        </g>
      </g>
    </g>

    <g transform="translate(206 442)">
      <g class="btc-nod" style="--d:.2s">
        <ellipse cx="2" cy="5" rx="18" ry="4" fill="rgba(0,0,0,.18)"/>
        <path class="s-character-limb" d="M-8 -14 L-10 2 M9 -14 L11 2"/>
        <path class="s-character-body" d="M-16 -48 C-5 -53 8 -53 19 -47 L22 -14 C8 -7 -8 -7 -21 -14 Z"/>
        <path class="s-character-arm" d="M15 -28 L27 -22"/>
        <path class="s-scarf" d="M-13 -41 C-3 -35 9 -35 19 -40"/>
        <circle cx="8" cy="-59" r="10.5" class="s-character-head"/>
        <path class="s-line" d="M-2 -61 C0 -70 14 -70 18 -60" stroke="var(--btc-line-strong)" fill="none"/>
        <circle cx="12" cy="-60" r="1.1" fill="rgba(15,23,42,.72)"/>
        <path class="s-line" d="M18 -16 L18 -39" stroke="var(--btc-line-strong)" stroke-width="1" opacity=".5"/>
      </g>
    </g>

    <g transform="translate(446 442) scale(-1 1)">
      <g class="btc-nod" style="--d:1.8s">
        <ellipse cx="2" cy="5" rx="18" ry="4" fill="rgba(0,0,0,.18)"/>
        <path class="s-character-limb" d="M-8 -14 L-10 2 M9 -14 L11 2"/>
        <path class="s-character-body" d="M-16 -48 C-5 -53 8 -53 19 -47 L22 -14 C8 -7 -8 -7 -21 -14 Z"/>
        <path class="s-character-arm" d="M15 -28 L27 -22"/>
        <path class="s-scarf" d="M-13 -41 C-3 -35 9 -35 19 -40" style="stroke:var(--btc-scene-c)"/>
        <circle cx="8" cy="-59" r="10.5" class="s-character-head"/>
        <path class="s-line" d="M-2 -61 C2 -72 18 -67 18 -58 L-1 -58" stroke="var(--btc-line-strong)" fill="rgba(16,32,51,.18)"/>
        <circle cx="12" cy="-60" r="1.1" fill="rgba(15,23,42,.72)"/>
        <path class="s-line" d="M18 -16 L18 -39" stroke="var(--btc-line-strong)" stroke-width="1" opacity=".5"/>
      </g>
    </g>

    <g opacity=".6">
      <path class="s-line s-faint" d="M148 503 C224 514 302 510 360 496" stroke-dasharray="1 8"/>
      <path class="s-line s-faint" d="M410 493 C472 505 518 505 558 494" stroke-dasharray="1 8"/>
      <circle class="f-a btc-blip" style="--d:.5s" cx="192" cy="348" r="2"/>
      <circle class="f-b btc-blip" style="--d:2.1s" cx="468" cy="338" r="2.2"/>
    </g>
  </svg>`,

  5: `
  <svg class="btc-art btc-s5" viewBox="0 0 640 620" role="img" aria-label="A leaf becomes a cell, and the cell opens into a small planetary orbit">
    <g>
      <ellipse class="s-line s-faint" cx="326" cy="322" rx="250" ry="162" transform="rotate(-7 326 322)" stroke-dasharray="1 14" opacity=".45"/>
      <path class="s-line s-faint" d="M92 172h14M99 165v14M540 462h14M547 455v14" opacity=".45"/>
    </g>

    <g transform="translate(158 330)">
      <g class="btc-motif" style="--d:0s">
        <path class="s-line s-c" d="M0 22 C-41 3 -48 -40 -7 -65 C32 -45 44 -1 8 19 C4 22 2 27 0 31 Z" stroke-width="1.8"/>
        <path class="s-line s-c btc-vein" pathLength="1" d="M0 28 C1 43 4 56 11 69" stroke-width="1.5"/>
        <path class="s-line s-c btc-vein" pathLength="1" d="M-1 15 C11 4 22 -6 31 -22" opacity=".7"/>
        <path class="s-line s-c btc-vein" pathLength="1" d="M-5 4 C-16 -9 -25 -20 -30 -35" opacity=".7"/>
        <path class="s-line s-faint btc-vein" pathLength="1" d="M-17 -13 C-15 -30 -12 -43 -7 -50" opacity=".4"/>
        <circle cx="36" cy="48" r="2.5" class="f-c opacity" opacity=".55"/>
      </g>
      <text class="btc-svg-label" y="102">LEAF</text>
    </g>

    <g transform="translate(330 350)">
      <g class="btc-motif" style="--d:1.2s">
        <circle r="59" class="s-line s-b" stroke-width="1.7"/>
        <circle r="43" class="s-line s-faint" stroke-dasharray="2 7"/>
        <circle r="16" cx="-8" cy="-9" class="s-line s-b" fill="rgba(34,211,238,.08)" stroke-width="1.4"/>
        <circle r="4.5" cx="-11" cy="-12" class="f-b"/>
        <ellipse cx="17" cy="16" rx="14" ry="6" class="s-line s-c" transform="rotate(-28 17 16)" opacity=".8"/>
        <ellipse cx="-20" cy="24" rx="9" ry="4" class="s-line s-b" transform="rotate(22 -20 24)" opacity=".55"/>
        <path class="s-line s-faint" d="M-30 -24 C-20 -35 -6 -40 8 -36 M22 29 C30 23 35 14 37 5" opacity=".55"/>
        <circle r="66" fill="none" stroke="var(--btc-line)" stroke-width=".7" opacity=".4" class="btc-cell-orbit"/>
      </g>
      <text class="btc-svg-label" y="95">CELL</text>
    </g>

    <g transform="translate(502 322)">
      <g class="btc-motif" style="--d:2.4s">
        <circle r="20" class="f-paper" stroke="var(--btc-scene-c)" stroke-width="1.4"/>
        <circle r="13" fill="none" stroke="var(--btc-scene-c)" stroke-width=".8" opacity=".6"/>
        <circle r="4" class="f-c"/>
        <ellipse class="s-line s-a" rx="70" ry="20" transform="rotate(-18)" stroke-width="1.2"/>
        <ellipse class="s-line s-faint" rx="48" ry="34" transform="rotate(38)" stroke-dasharray="2 7"/>
        <circle cx="-62" cy="21" r="5.2" class="f-a"/>
        <circle cx="44" cy="-30" r="3.8" class="f-b"/>
        <circle cx="31" cy="41" r="2.5" class="f-c"/>
        <path class="s-line s-faint" d="M-88 -56 h10 M-83 -61 v10" opacity=".5"/>
      </g>
      <text class="btc-svg-label" y="92">ORBIT</text>
    </g>

    <g>
      <path class="s-line s-faint" d="M182 318 C238 238 292 248 330 320 C368 394 430 386 468 338" stroke-dasharray="2 9" opacity=".55"/>
      <g transform="translate(158 330)">
        <circle class="btc-travel-dot" r="4" fill="var(--btc-scene-a)"/>
      </g>
    </g>

    <g opacity=".55">
      <circle class="f-c btc-bloom-dot" style="--d:.4s" cx="126" cy="218" r="2"/>
      <circle class="f-b btc-bloom-dot" style="--d:1.7s" cx="288" cy="192" r="1.8"/>
      <circle class="f-a btc-bloom-dot" style="--d:2.9s" cx="568" cy="230" r="2.2"/>
      <circle class="f-c btc-bloom-dot" style="--d:3.8s" cx="494" cy="464" r="1.7"/>
    </g>
  </svg>`,

  6: `
  <svg class="btc-art btc-s6" viewBox="0 0 640 620" role="img" aria-label="A tiny wanderer faces three luminous branching paths that pull back to reveal one larger connected network">
    <defs>
      <radialGradient id="btc-h6">
        <stop offset="0%" stop-color="#c4b5fd" stop-opacity=".18"/>
        <stop offset="52%" stop-color="#22d3ee" stop-opacity=".055"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <g class="btc-camera">
      <g>
        <ellipse class="s-line s-faint" cx="366" cy="330" rx="260" ry="162" transform="rotate(8 366 330)" stroke-dasharray="1 15" opacity=".45"/>
        <ellipse class="s-line s-faint" cx="404" cy="320" rx="176" ry="112" transform="rotate(-22 404 320)" stroke-dasharray="2 11" opacity=".34"/>
      </g>

      <g transform="translate(456 314)">
        <circle r="138" fill="url(#btc-h6)"/>
        <g class="btc-core-halo">
          <circle r="62" fill="none" stroke="var(--btc-scene-a)" stroke-width=".8" opacity=".4"/>
          <circle r="79" fill="none" stroke="var(--btc-scene-b)" stroke-width=".6" opacity=".24"/>
        </g>
        <circle r="28" class="s-line s-strong f-paper"/>
        <ellipse class="s-line s-a" rx="48" ry="13" transform="rotate(-19)" stroke-width="1.2"/>
        <circle r="7" class="f-a"/>
        <circle r="2.4" class="f-ink"/>
        <g class="btc-mini-orbit" style="transform-origin:center">
          <circle cx="38" cy="22" r="3.2" class="f-c"/>
        </g>
      </g>

      <g class="btc-s6-wires">
        <path pathLength="1" class="s-line s-a btc-wire" style="--d:.1s" d="M218 460 C260 402 282 336 320 270"/>
        <path pathLength="1" class="s-line s-c btc-wire" style="--d:.24s" d="M218 460 C262 444 310 402 348 360"/>
        <path pathLength="1" class="s-line s-b btc-wire" style="--d:.38s" d="M218 460 C266 478 292 460 326 446"/>
        <path pathLength="1" class="s-line s-a btc-wire" style="--d:.6s" d="M320 270 C368 266 410 286 428 306" opacity=".74"/>
        <path pathLength="1" class="s-line s-c btc-wire" style="--d:.72s" d="M348 360 C390 352 420 336 434 322" opacity=".74"/>
        <path pathLength="1" class="s-line s-b btc-wire" style="--d:.84s" d="M326 446 C380 440 420 400 438 338" opacity=".74"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1s" d="M320 270 C366 210 444 186 504 204"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.12s" d="M438 338 C482 350 520 342 548 326"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.24s" d="M326 446 C376 484 438 480 486 458"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.36s" d="M504 204 C536 240 552 282 548 326"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.48s" d="M548 326 C536 380 514 424 486 458"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.6s" d="M486 458 C402 478 324 470 282 444" opacity=".6"/>
        <path pathLength="1" class="s-line s-faint btc-wire" style="--d:1.72s" d="M282 444 C286 390 298 326 320 270" opacity=".5"/>
      </g>

      <g class="btc-s6-nodes">
        <g transform="translate(320 270)"><g class="btc-node" style="--d:.65s">
          <circle r="14" fill="none" stroke="var(--btc-scene-a)" stroke-width="1"/>
          <rect x="-5" y="-5" width="10" height="10" rx="2" class="f-a" transform="rotate(45)"/>
        </g></g>
        <g transform="translate(348 360)"><g class="btc-node" style="--d:.75s">
          <circle r="9" class="f-paper" stroke="var(--btc-scene-c)" stroke-width="1"/>
          <circle r="2" class="f-c"/>
        </g></g>
        <g transform="translate(326 446)"><g class="btc-node" style="--d:.85s">
          <circle r="8" class="f-paper" stroke="var(--btc-scene-b)" stroke-width="1"/>
          <circle r="1.8" class="f-b"/>
        </g></g>
        <g transform="translate(504 204)"><g class="btc-node" style="--d:1.15s">
          <circle r="17" fill="none" stroke="var(--btc-line)" stroke-width=".8"/>
          <circle r="3.6" class="f-a"/>
        </g></g>
        <g transform="translate(548 326)"><g class="btc-node" style="--d:1.3s">
          <circle r="12" class="f-paper" stroke="var(--btc-scene-b)" stroke-width="1"/>
          <circle r="2.4" class="f-b"/>
        </g></g>
        <g transform="translate(486 458)"><g class="btc-node" style="--d:1.45s">
          <circle r="19" fill="none" stroke="var(--btc-line)" stroke-width=".8"/>
          <circle r="4" class="f-c"/>
        </g></g>
      </g>

      <g transform="translate(182 460)">
        <g class="btc-final-bob">
          <ellipse cx="2" cy="5" rx="18" ry="4" fill="rgba(0,0,0,.2)"/>
          <path class="s-character-limb" d="M-8 -14 L-10 2 M9 -14 L11 2"/>
          <path class="s-character-body" d="M-15 -48 C-4 -53 9 -53 18 -47 L21 -14 C7 -7 -7 -7 -20 -14 Z"/>
          <path class="s-character-arm" d="M15 -28 L25 -33"/>
          <path class="s-scarf" d="M-13 -41 C-3 -35 9 -35 18 -40"/>
          <circle cx="7" cy="-59" r="10.5" class="s-character-head"/>
          <path class="s-line" d="M-3 -61 C-1 -70 13 -70 17 -60" stroke="var(--btc-line-strong)" fill="none"/>
          <circle cx="11" cy="-60" r="1.1" fill="rgba(15,23,42,.72)"/>
          <circle cx="21" cy="-27" r="5" fill="rgba(242,202,145,.9)"/>
        </g>
      </g>

      <g opacity=".5">
        <path class="s-line s-faint" d="M114 492 C204 502 290 498 362 486" stroke-dasharray="1 8"/>
        <circle class="f-a btc-node-drift" style="--d:.6s" cx="264" cy="330" r="2"/>
        <circle class="f-b btc-node-drift" style="--d:2.2s" cx="414" cy="238" r="1.8"/>
        <circle class="f-c btc-node-drift" style="--d:3.4s" cx="484" cy="398" r="2.2"/>
      </g>
      <g transform="translate(456 314)"><circle data-anchor r="2" class="btc-anchor-dot"/></g>
    </g>
  </svg>`
};
