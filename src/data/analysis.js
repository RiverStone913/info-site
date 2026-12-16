// 교사용 "학생별 분석"의 설정(학생별 활동 분석 설계안 1단계).
// - 차시(쪽)마다 대표 성취기준 하나를 정한다. 소단원에 성취기준이 하나뿐이면 그것을, 여럿이면 그 차시의 활동 내용과
//   가장 가까운 것을 PICK 에 직접 적는다 [사용자 2026-12-16: "활동 내용과 가장 유사한 성취기준을 골라서 제시"].
// - 성취기준이 없는 차시(시작, 마무리)는 '' → 성취기준별 표에는 들어가지 않고 "그 밖의 차시"로 센다.
import { days, standards } from './course.js';
import { pad } from '../lib/url.js';

const PICK = {
  d05p1: '12정01-03', // 장치를 골라 사물 인터넷 시스템 설계하기
  d20p1: '12정03-09', // 문제를 나누고 데이터 읽기(프로그램 설계·구현)
  d20p2: '12정03-09', // 통계 구하기(구현)
  d20p3: '12정03-10', // 시험하고, 서로의 프로그램 평가하고 나누기
  d25p1: '12정04-02', // 회귀·분류·군집, 지도학습과 비지도학습
  d25p2: '12정04-03', // 코랩 회귀 모델로 문제 해결, 예측을 어디까지 믿을지
};

export const MAIN_STD = {};
for (const d of days) {
  for (const p of d.periods || []) {
    const id = `d${pad(d.n)}p${p.n}`;
    const list = d.std || [];
    if (list.length > 1 && !PICK[id]) throw new Error(`analysis.js: ${id}(${d.code})는 성취기준이 ${list.length}개예요. PICK 에 대표 성취기준을 정해 주세요.`);
    const s = PICK[id] || list[0] || '';
    if (s && !standards[s]) throw new Error(`analysis.js: ${id}의 성취기준 ${s} 가 standards 에 없어요.`);
    MAIN_STD[id] = s;
  }
}

/** 성취기준 목록(차례대로)과 문장 */
export const STD_LIST = Object.keys(standards).filter((s) => Object.values(MAIN_STD).includes(s));
export const stdText = (s) => standards[s] || '';
/** 표의 머리에 쓰는 짧은 이름: '12정02-01' → '02-01' */
export const stdShort = (s) => s.replace(/^12정/, '');
/** 화면에 보일 이름 */
export const stdLabel = (s) => `[${s}]`;

/** 참고용으로만 볼 차시(정답률을 피드백 근거로 쓰지 않음). 이 과목은 없다. */
export const REF_PAGES = [];

/**
 * 학생의 반. 학번 5자리: 첫 글자 학년, 다음 두 글자 반, 나머지 번호 [사용자 2026-12-16].
 * roster: "명단" 시트의 그 학생 줄(없으면 null).
 */
export function groupOf(sid) {
  const s = String(sid);
  return /^\d{5}$/.test(s) ? `${s[0]}학년 ${Number(s.slice(1, 3))}반` : '그 밖의 학번';
}

/** 반 이름 앞에 학교(이 과목은 "세마고 2027-1"처럼 학기가 붙은 값)를 붙일지. 학기마다 학생이 다르므로 붙인다. */
export const GROUP_BY_SCHOOL = true;
