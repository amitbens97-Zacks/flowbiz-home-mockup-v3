// "לוח העסק" as a real board: a cork board in a wooden frame, and every finished step pins one note
// onto its zone. The zones follow the Business Model Canvas (money on top, the customer side in the
// middle row, the behind-the-scenes blocks folded into one zone).
// The board always looks like a board, never like an empty form:
// - a note still to come is a faded "waiting note" with the short question it will answer (what is missing);
// - the zone of the next step is lit, and its waiting note says "הבא: ..." (what to do now);
// - "הלוח המלא" shows the same board full, with the month on target (the desired state).
// From "לקוחות משלמים" the built customer zones get one number card pinned on top of their notes.
import { html, Icon, cx, useState } from './lib.js';
import { AREAS, STEPS, NUMBERS_STEP, MONEY_ASK, USER, LOGO, ABOUT } from './data.js';
import { viewOf } from './canvas.js';

const TILTS = [-1, 0.7, -0.5, 0.9, -0.7, 0.4];
const tiltOf = (i) => TILTS[i % TILTS.length];

const Pin = ({ tone }) => html`<i class=${cx('bd-pin', tone && `is-${tone}`)} aria-hidden="true"></i>`;

function StepNote({ i, fresh }) {
  const s = STEPS[i];
  const logo = LOGO && s.name === 'שם ולוגו';
  return html`<span class=${cx('bd-note', fresh === i && 'is-new', logo && 'has-logo')} style=${{ '--tilt': `${tiltOf(i)}deg` }} title=${s.name}><${Pin} />${logo && html`<img src=${LOGO} alt="" class="bd-note-logo" />`}<b>${s.note}</b></span>`;
}

// Folded: a zone's notes become one pile, the first note on top and "+N" for the rest.
function Pile({ done, fresh }) {
  const s = STEPS[done[0]];
  return html`<span class=${cx('bd-note bd-pile', done.includes(fresh) && 'is-new')} style=${{ '--tilt': `${tiltOf(done[0])}deg` }} title=${done.map((i) => STEPS[i].note).join(' · ')}>
    <${Pin} /><b>${s.note}</b><span class="bd-more" dir="ltr">+${done.length - 1}</span>
  </span>`;
}

// A note that is not there yet: the question it will answer, or "הבא: <step>" for the next one.
function Waiting({ i, next, text }) {
  return html`<span class=${cx('bd-wait', next && 'is-next')} style=${{ '--tilt': `${next ? 0 : tiltOf(i) * 0.5}deg` }}>
    <i class="bd-pin-hole" aria-hidden="true"></i>
    ${next ? html`<${Icon} name="pencil" size=${15} /><b>הבא: ${STEPS[i].name}</b>` : html`<span>${text}</span>`}
  </span>`;
}

function Zone({ area, current, sc, fixed, weak, hot, fresh, onOpen, folded }) {
  const v = viewOf(area, current, sc, fixed);
  const isMoney = area.row === 'money';
  const done = isMoney ? [] : area.steps.filter((i) => i < current);
  const todo = isMoney ? [] : area.steps.filter((i) => i >= current);
  const hasNext = isMoney ? current === NUMBERS_STEP && area.id === 'in' : todo.includes(current);
  const closed = isMoney ? current < NUMBERS_STEP : !done.length && !hasNext;

  let body;
  if (isMoney) {
    if (current <= NUMBERS_STEP) {
      body = html`<${Waiting} i=${NUMBERS_STEP} next=${hasNext} text=${MONEY_ASK[area.id]} />
        ${current === 0 && area.id === 'in' && html`<span class="hand bd-hand">כל שלב = פתק</span>`}`;
    } else if (v.kind === 'notes') {
      body = html`<span class=${cx('bd-note', fresh === NUMBERS_STEP && 'is-new')} style=${{ '--tilt': `${area.id === 'in' ? -1.2 : 1.3}deg` }}><${Pin} /><b>${v.notes[0]}</b></span>`;
    }
  }
  // A live number only where the zone is already built (no "0" on a zone whose chapter is still closed).
  const card =
    v.kind === 'live' &&
    (isMoney || done.length > 0) &&
    html`<span class="bd-card" style=${{ '--tilt': `${area.id === 'left' ? 1.1 : -0.9}deg` }}>
      <${Pin} tone=${hot ? 'amber' : 'white'} />
      <span class="bd-big"><b class=${cx(v.money && 'is-money')}>${v.big}</b><em>${v.small}</em></span>
      ${v.bar != null && html`<span class="cv-bar" aria-hidden="true"><i style=${{ width: `${Math.min(100, v.bar * 100)}%` }}></i><u style=${{ insetInlineStart: `${Math.min(1, v.mark) * 100}%` }} title="איפה צריך להיות היום"></u></span>`}
    </span>`;

  // The heading carries only a warning (below pace). Chapter chips and counts were noise:
  // a locked zone is already faded, and its waiting notes say what is missing.
  const status = !hot && weak ? html`<span class="cv-dot is-weak" title="מתחת לקצב"></span>` : null;

  const said = isMoney ? (v.kind === 'live' ? `${v.big}, ${v.small}` : v.kind === 'notes' ? v.notes[0] : MONEY_ASK[area.id]) : done.length ? done.map((i) => STEPS[i].note).join(', ') : `חסר: ${todo.map((i) => STEPS[i].ask).join(' ')}`;
  return html`<button type="button" class=${cx('bd-zone', isMoney && 'is-money', area.id === 'back' && 'is-back', closed && 'is-locked', hasNext && 'has-next', hot && 'is-hot')} style=${{ '--span': area.span }} aria-label=${`${area.label}. ${said}${hot ? '. צוואר הבקבוק' : ''}`} onClick=${() => onOpen(area.id)}>
    <span class="bd-label"><${Icon} name=${area.icon} size=${18} />${area.label}${status && html`<span class="ms-1 inline-flex">${status}</span>`}</span>
    <span class="bd-stack">
      ${card}
      ${body}
      ${folded && done.length > 1 ? html`<${Pile} done=${done} fresh=${fresh} />` : done.map((i) => html`<${StepNote} key=${i} i=${i} fresh=${fresh} />`)}
      ${(folded ? todo.filter((i) => i === current || (!done.length && i === todo[0])) : todo).map((i) => html`<${Waiting} key=${i} i=${i} next=${i === current} text=${STEPS[i].ask} />`)}
    </span>
    ${hot && html`<span class="cv-hot-tag bd-hot-tag">צוואר הבקבוק</span>`}
  </button>`;
}

const FOLD_KEY = 'flowbiz-board-folded';

export function Board({ current, sc, fixed, health, fresh, onOpen, side, peek, onPeek }) {
  // Folded by default: one pile per zone keeps the board calm; "לפתוח" shows every note.
  const [folded, setFolded] = useState(() => sessionStorage.getItem(FOLD_KEY) !== '0');
  const toggleFold = () => {
    sessionStorage.setItem(FOLD_KEY, folded ? '0' : '1');
    setFolded(!folded);
  };
  const named = current > 5; // "שם ולוגו" done: the board carries the business name
  const notes = Math.min(current, STEPS.length);
  const logo = named && LOGO && !peek;
  const does = !peek && current > 0 && ABOUT.does; // step 1 "מציאת רעיון" done
  const slogan = !peek && current > 6 && ABOUT.slogan; // step 7 "דף המסרים" done
  const canFold = AREAS.some((a) => a.row !== 'money' && a.steps.filter((i) => i < current).length > 1);
  return html`<div class=${cx('bd-frame', peek && 'is-peek')}>
    <div class="bd-cork">
      <div class="bd-head">
        <span class=${cx('bd-plate', logo && 'has-logo', (does || slogan) && 'has-about')}>${peek
          ? 'ככה נראה עסק בקצב'
          : html`${logo && html`<img src=${LOGO} alt="" class="bd-plate-logo" />`}
              <span class="bd-plate-text">
                <span class="bd-plate-name">${named ? USER.business : `הלוח של ${USER.firstName}`}</span>
                ${slogan && html`<span class="bd-plate-slogan" style=${{ color: ABOUT.accent }}>${slogan}</span>`}
                ${does && html`<span class="bd-plate-does">${does}</span>`}
              </span>`}</span>
        <span class="bd-tools">
          ${!peek && html`<span class="bd-notes-count">${notes}/${STEPS.length} פתקים</span>`}
          ${canFold &&
          html`<button type="button" class="bd-tool" onClick=${toggleFold} aria-pressed=${!folded}>
            <${Icon} name=${folded ? 'chevrons-up-down' : 'chevrons-down-up'} size=${15} />${folded ? 'לפתוח את הפתקים' : 'לקפל את הפתקים'}
          </button>`}
          <button type="button" class=${cx('bd-peek', peek && 'is-on')} onClick=${onPeek} aria-pressed=${!!peek}>
            <${Icon} name=${peek ? 'arrow-right' : 'eye'} size=${16} />${peek ? 'חזרה ללוח שלי' : current >= STEPS.length ? 'המצב הרצוי' : 'הלוח המלא'}
          </button>
        </span>
      </div>
      <div class="bd-zones" role="group" aria-label=${peek ? 'דוגמה: הלוח המלא' : 'לוח העסק'}>
        ${AREAS.map((a) => html`<${Zone} key=${a.id} area=${a} current=${current} sc=${sc} fixed=${fixed} weak=${health.weak[a.id]} hot=${health.bottleneck === a.id} fresh=${fresh} onOpen=${onOpen} folded=${folded && canFold} />`)}
      </div>
      <div class="bd-side">${side}</div>
    </div>
  </div>`;
}
