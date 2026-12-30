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
 *   - roles   : { "학생 id": "역할" }. 이름 뒤에 역할이 작게 붙는다. 없어도 된다.
 *   - slides  : 발표 자료 PDF 경로(slides/<영문 이름>.pdf). 넣으면 "발표 자료 보기" 버튼이 생긴다.
 *   - topic, intro, url, shot 을 비워 두면 그 자리에 "준비 중"이 나온다.
 *
 * 회차 (ROUNDS)
 *   회차마다 학생·팀 배열을 따로 둔다. 1회차는 STUDENTS·TEAMS, 2회차는 STUDENTS_2·TEAMS_2.
 *   처음 열면 작품이 있는 가장 최근 회차가 나오고, 주소 뒤에 ?round=1 을 붙이면 그 회차가 열린다.
 *   학생 id 는 회차가 달라도 겹치지 않게 한다. 2회차 팀 캡처 파일은 shots/team-5.webp 부터 쓴다.
 */
const EXHIBITION = {
  title: ["동아마이스터고등학교", "AI 바이브 코딩 캠프 전시회"],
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
  { name: "동고동락", topic: "성적계산기", intro: "지필고사와 수행평가 점수를 입력해 현재 성적과 수준을 파악하고, 결과를 이미지로 저장해 친구와 공유하는 웹앱", url: "https://luminous-medovik-7f6c81.netlify.app/", shot: "shots/team-1.webp",
    members: ["park-doyun", "park-eunhyeok", "lee-dain"],
    roles: { "park-doyun": "PPT 제작", "park-eunhyeok": "PPT 발표", "lee-dain": "아이디어 제시" },
    slides: "slides/donggodongrak.pdf" },
  { name: "옹범이와 친구들", topic: "기숙사 생활을 편리하게 만들기", intro: "세탁실·헬스장 현황 확인, 조식 신청, 외출·외박 신청, 상벌점 조회를 한 번의 로그인으로 처리하는 기숙사 통합 플랫폼 DORM:ON. 시연용 관리자 아이디 dormon_admin, 비밀번호 DormOn2026!", url: "https://funny-pasca-32494b.netlify.app/", shot: "shots/team-2.webp",
    members: ["shin-donguk", "park-jongbeom", "kim-seongyun", "lee-taehyeon-20311"],
    roles: { "shin-donguk": "디자인 및 제작", "park-jongbeom": "치어 및 도움", "kim-seongyun": "치어 및 도움", "lee-taehyeon-20311": "아이디어 기획 및 발표" },
    slides: "slides/ongbeom-and-friends.pdf" },
  { name: "얼간이들", topic: "루틴 생성 사이트", intro: "하루 루틴을 달력에 등록하고 완료 여부와 연속 달성 일수를 확인하는 루틴 플래너", url: "https://iloverpg.github.io/routine_planner/", shot: "shots/team-3.webp",
    members: ["lee-taehyeon-20211", "jeong-jaeyeong", "lee-juhyeok"],
    roles: { "lee-taehyeon-20211": "제작", "jeong-jaeyeong": "아이디어", "lee-juhyeok": "보조" },
    slides: "slides/routine-planner.pdf" },
  { name: "여행ON", topic: "하나부터 열까지 여행 다 짜주는 웹앱", intro: "랜덤 여행지 추천부터 예상 경비까지 한 번에 준비하는 웹앱", url: "https://resplendent-buttercream-d4caa1.netlify.app", shot: "shots/team-4.webp",
    members: ["park-sumin", "choi-taehyeon", "kim-juno"],
    roles: { "park-sumin": "PPT 제작", "choi-taehyeon": "웹앱 제작", "kim-juno": "웹앱 제작" },
    slides: "slides/yeohaeng-on.pdf" },
];

/* ── 2회차 ── */
const STUDENTS_2 = [
  { id: "kim-taeuk", name: "김태욱", url: "https://strong-heliotrope-909d06.netlify.app", shot: "shots/kim-taeuk.webp" },
  { id: "kim-byeol", name: "김별", url: "https://resplendent-douhua-5283bd.netlify.app", shot: "shots/kim-byeol.webp" },
  { id: "park-junpyo", name: "박준표", url: "https://enchanting-malabi-2572f6.netlify.app", shot: "shots/park-junpyo.webp" },
  { id: "kim-seon-gyun", name: "김선균", url: "https://sprightly-frangollo-684272.netlify.app", shot: "shots/kim-seon-gyun.webp" },
  { id: "song-eunsu", name: "송은수", url: "https://precious-croissant-370231.netlify.app", shot: "shots/song-eunsu.webp" },
  { id: "choi-mingi", name: "최민기", url: "https://melodic-douhua-57cbd2.netlify.app", shot: "shots/choi-mingi.webp" },
  { id: "park-jaejin", name: "박재진", url: "https://luminous-dieffenbachia-4b7130.netlify.app", shot: "shots/park-jaejin.webp" },
  { id: "pyo-jaeyun", name: "표재윤", url: "https://elaborate-tartufo-0da1c1.netlify.app", shot: "shots/pyo-jaeyun.webp" },
  { id: "lee-seungmin", name: "이승민", url: "https://benevolent-jalebi-ee9db3.netlify.app", shot: "shots/lee-seungmin.webp" },
  { id: "ryu-jaemin", name: "류재민", url: "https://voluble-kataifi-840cb8.netlify.app", shot: "shots/ryu-jaemin.webp" },
  { id: "kim-gisu", name: "김기수", url: "https://coruscating-dragon-0d0c56.netlify.app", shot: "shots/kim-gisu.webp" },
  { id: "kwon-mingyeol", name: "권민결", url: "https://transcendent-truffle-64b5bf.netlify.app", shot: "shots/kwon-mingyeol.webp" },
  { id: "bang-seonghun", name: "방성훈", url: "https://silver-sable-c6cc03.netlify.app", shot: "shots/bang-seonghun.webp" },
];

const TEAMS_2 = [
];

const ROUNDS = [
  { id: "1", label: "1회차", date: "2026-12-15 ~ 2026-12-16", students: STUDENTS, teams: TEAMS },
  { id: "2", label: "2회차", date: "2026-12-29 ~ 2026-12-30", students: STUDENTS_2, teams: TEAMS_2 },
];
