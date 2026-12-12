// 저장된 학사 일정을 읽어 화면의 평가 시기와 진도 계획표를 고쳐 쓴다.
// - 기록 서버가 있으면 서버의 것(모든 학생에게 같게 보인다), 없으면 이 기기에 저장한 것(교사 기기에서만 보인다).
// - 저장한 일정이 없으면 아무것도 바꾸지 않는다(빌드할 때 넣은 기본값이 그대로 보인다).
import { TRACK_URL, TERM, termLabel } from '../data/config.js';
import { siteData, lastSiteData } from './sitedata.js';
import { plan, whenOfHour, clean } from '../lib/schedule.js';

export const LOCAL_KEY = `info:sched:${TERM}`;

export function localSchedule() {
  try { const s = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null'); return s ? clean(s) : null; } catch { return null; }
}

/** 서버에 저장된 것 가운데 지금 학기의 일정. 없으면 이 기기의 것. */
export async function loadSchedule(force = false) {
  if (TRACK_URL) {
    const d = await siteData(force);
    const s = d && d.schedule && d.schedule[TERM];
    if (s) return clean(s);
  }
  return localSchedule();
}

function early() {
  const d = TRACK_URL ? lastSiteData() : null;
  const s = d && d.schedule && d.schedule[TERM];
  return s ? clean(s) : localSchedule();
}

export function apply(sched) {
  const meta = document.querySelector('[data-sched-meta]');
  if (!sched || !meta) return;
  const total = Number(meta.dataset.total), perWeek = Number(meta.dataset.perweek);
  const p = plan(sched, total, perWeek);
  document.querySelectorAll('[data-when]').forEach((el) => {
    if (el.dataset.when === 'exam') { if (p.exam) el.textContent = p.exam; return; }
    const label = whenOfHour(p, Number(el.dataset.hour));
    if (label) el.textContent = label;
  });
  window.__sched = { sched, plan: p };   // 이 알림보다 늦게 준비된 쪽(진도 계획표)이 읽어 간다
  document.dispatchEvent(new CustomEvent('sched:ready', { detail: window.__sched }));
}

// 빌드할 때 들어간 학기 이름과 평가 시기의 기본 글을 지금 학기의 것으로 바꾼다(학기는 날짜로 정해진다).
const SEM = TERM.endsWith('-2') ? 2 : 1;
document.querySelectorAll('[data-termlabel]').forEach((el) => { el.textContent = termLabel(); });
document.querySelectorAll('[data-termcode]').forEach((el) => { el.textContent = TERM; });
document.querySelectorAll('[data-when][data-w1]').forEach((el) => { el.textContent = el.dataset[`w${SEM}`]; });

const first = early();
if (first) apply(first);
loadSchedule().then((s) => { if (s && JSON.stringify(s) !== JSON.stringify(first)) apply(s); });
