/* 전시회 데이터 — 학생과 팀은 이 파일만 고치면 두 화면에 반영된다.
 *
 * 학생 추가·수정 (STUDENTS)
 *   { id: "hong-gildong", name: "홍길동", url: "https://....netlify.app", shot: "shots/hong-gildong.webp" }
 *   - id        : 영문 소문자와 - 만. 팀의 members 에서 이 값으로 가리킨다.
 *   - studentNo : 동명이인일 때만 적는다. 이름 옆에 작게 표시된다.
 *   - url       : 자기소개 웹앱 주소. 비워 두면("") 빈 액자와 이름만 나온다.
 *   - shot      : 첫 화면 캡처 파일. tools/capture.py 가 shots/<id>.webp 로 만든다.
 *   - manualShot: true 이면 capture.py 가 그 학생의 캡처를 덮어쓰지 않는다.
 *
 * 팀 추가·수정 (TEAMS)
 *   { name: "1팀", topic: "주제", intro: "한두 문장 소개", url: "https://...", shot: "shots/team-1.webp",
 *     members: ["choi-taehyeon", "lee-taehyeon-20311"] }
 *   - members : 학생 id 를 적으면 이름이 자기소개 웹앱 링크가 된다.
 *               STUDENTS 에 없는 값은 이름으로 보고 링크 없이 그대로 표시한다.
 *   - topic, intro, url, shot 을 비워 두면 그 자리에 "준비 중"이 나온다.
 */
const EXHIBITION = {
  title: ["동아마이스터고등학교", "AI 바이브 코딩 캠프 전시회"],
  date: "2026-12-15 ~ 2026-12-16",
};

const STUDENTS = [
  { id: "choi-taehyeon", name: "최태현", url: "https://marvelous-granita-9d6433.netlify.app", shot: "shots/choi-taehyeon.webp" },
  { id: "lee-taehyeon-20211", name: "이태현", studentNo: "20211", url: "https://iloverpg.github.io/introduce_myself-1/", shot: "shots/lee-taehyeon-20211.webp", manualShot: true },
  { id: "kim-juno", name: "김준오", url: "https://regal-biscuit-af566a.netlify.app/", shot: "shots/kim-juno.webp" },
  { id: "park-sumin", name: "박수민", url: "https://grand-marzipan-8e7064.netlify.app", shot: "shots/park-sumin.webp" },
  { id: "kim-seongyun", name: "김성윤", url: "https://cute-fenglisu-0f4f7e.netlify.app", shot: "shots/kim-seongyun.webp" },
  { id: "park-jongbeom", name: "박종범", url: "https://babobabobabo88.netlify.app/", shot: "shots/park-jongbeom.webp" },
  { id: "shin-donguk", name: "신동욱", url: "https://hilarious-licorice-dd7932.netlify.app/", shot: "shots/shin-donguk.webp" },
  { id: "lee-taehyeon-20311", name: "이태현", studentNo: "20311", url: "https://dlxogus09.netlify.app/", shot: "shots/lee-taehyeon-20311.webp" },
  { id: "jeong-jaeyeong", name: "정재영", url: "https://effulgent-crumble-796ddd.netlify.app/", shot: "shots/jeong-jaeyeong.webp" },
  { id: "lee-dain", name: "이다인", url: "https://stupendous-cajeta-9d2bfc.netlify.app/", shot: "shots/lee-dain.webp" },
  { id: "park-doyun", name: "박도윤", url: "https://serene-bubblegum-ff999f.netlify.app", shot: "shots/park-doyun.webp" },
  { id: "park-eunhyeok", name: "박은혁", url: "https://superlative-kringle-e139ca.netlify.app/", shot: "shots/park-eunhyeok.webp" },
  { id: "lee-juhyeok", name: "이주혁", url: "https://helpful-gingersnap-ccf2cf.netlify.app/", shot: "shots/lee-juhyeok.webp" },
];

const TEAMS = [
  { name: "1팀", topic: "", intro: "", url: "", shot: "", members: [] },
  { name: "2팀", topic: "", intro: "", url: "", shot: "", members: [] },
  { name: "3팀", topic: "", intro: "", url: "", shot: "", members: [] },
  { name: "4팀", topic: "", intro: "", url: "", shot: "", members: [] },
];
