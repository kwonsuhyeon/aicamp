/* 전시회 두 화면(index.html, teams.html)이 함께 쓰는 그리기 코드.
 * <body data-page="students"> 또는 <body data-page="teams"> 로 화면을 구분한다. */
(function () {
  const page = document.body.dataset.page === "teams" ? "teams" : "students";
  const gallery = document.getElementById("gallery");

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const ext = (a, url) => { a.href = url; a.target = "_blank"; a.rel = "noopener"; return a; };
  // 회차: 주소의 ?round= 값, 없으면 이 화면에 작품이 있는 가장 최근 회차
  const latest = ROUNDS.filter(r => r[page].length).pop() || ROUNDS[ROUNDS.length - 1];
  const round = ROUNDS.find(r => r.id === new URLSearchParams(location.search).get("round")) || latest;
  const byId = Object.fromEntries(ROUNDS.flatMap(r => r.students).map(s => [s.id, s]));
  const shown = round.students.filter(s => s.url).length;

  function nameNode(s) {
    const f = document.createDocumentFragment();
    f.append(s.name);
    if (s.studentNo) f.append(el("span", "sno", s.studentNo));
    return f;
  }
  function shotNode(src, fallbackText, fallbackClass) {
    if (!src) return el("div", "shot " + fallbackClass, fallbackText);
    const img = el("img", "shot");
    img.alt = ""; img.loading = "lazy"; img.src = src;
    img.onerror = () => img.replaceWith(el("div", "shot letter", fallbackText));
    return img;
  }

  function studentSpot(s, i) {
    const spot = el("div", "spot" + (s.url ? "" : " waiting"));
    spot.append(el("div", "lamp"));
    const piece = s.url ? ext(el("a", "piece"), s.url) : el("div", "piece");
    if (s.url) piece.setAttribute("aria-label", s.name + (s.studentNo ? " " + s.studentNo : "") + " 자기소개 웹앱 열기");
    const frame = el("div", "frame");
    frame.append(s.url ? shotNode(s.shot, s.name[0], "letter") : el("div", "shot empty", "준비 중"));
    const plate = el("div", "plate");
    plate.append(el("span", "no", "No. " + String(i + 1).padStart(2, "0")));
    const b = el("b"); b.append(nameNode(s)); plate.append(b);
    piece.append(frame, plate); spot.append(piece);
    return spot;
  }

  function teamSpot(t) {
    const spot = el("div", "spot team");
    spot.append(el("div", "lamp"));
    const piece = el("div", "piece");
    const frame = el("div", "frame");
    const shot = shotNode(t.shot, t.shot ? t.name : "준비 중", t.shot ? "letter" : "empty");
    if (t.url) { const link = ext(el("a", "frame-link frame"), t.url); link.setAttribute("aria-label", t.name + " 사이트 열기"); link.append(shot); piece.append(link); }
    else { frame.append(shot); piece.append(frame); }
    const plate = el("div", "plate");
    const ul = el("ul", "members");
    (t.members || []).forEach(m => {
      const li = el("li"), s = byId[m];
      if (s && s.url) { const a = ext(el("a"), s.url); a.append(nameNode(s)); li.append(a); }
      else if (s) li.append(nameNode(s));
      else li.textContent = m;
      const role = t.roles && t.roles[m];
      if (role) li.append(el("span", "role", role));
      ul.append(li);
    });
    if (!ul.children.length) ul.append(el("li", "", "팀원 준비 중"));
    plate.append(
      el("span", "no", t.name),
      el("h3", t.topic ? "" : "pending", t.topic || "주제 준비 중"),
      ul,
      el("p", "", t.intro || "공개 예정"),
      t.url ? ext(el("a", "go", "사이트 보기 →"), t.url) : el("span", "go off", "준비 중")
    );
    if (t.slides) plate.append(ext(el("a", "go alt", "발표 자료 보기"), t.slides));
    piece.append(plate); spot.append(piece);
    return spot;
  }

  function entrance() {
    const e = el("div", "entrance");
    e.append(el("div", "kicker", "ONLINE EXHIBITION"));
    const h1 = el("h1");
    EXHIBITION.title.forEach((line, i) => { if (i) h1.append(el("br")); h1.append(line); });
    const tabs = el("nav", "rounds");
    tabs.setAttribute("aria-label", "회차");
    ROUNDS.forEach(r => {
      const a = el("a", "", r.label); a.href = "?round=" + r.id;
      if (r === round) a.setAttribute("aria-current", "page");
      tabs.append(a);
    });
    const signs = el("nav", "signs");
    signs.setAttribute("aria-label", "전시실");
    [
      ["students", "index.html", "제1전시실", "자기소개 " + shown + "점"],
      ["teams", "teams.html", "제2전시실", round.teams.length ? "팀 프로젝트 " + round.teams.length + "점" : "팀 프로젝트 준비 중"],
    ].forEach(([key, href, small, label]) => {
      const a = el("a"); a.href = href + "?round=" + round.id;
      if (key === page) a.setAttribute("aria-current", "page");
      a.append(el("small", "", small), label);
      signs.append(a);
    });
    e.append(h1, tabs, el("div", "date", round.date), signs);
    // 발표 화면을 보고 휴대폰으로 같은 전시실을 여는 QR. QR 주소에는 회차가 없어 처음 열리는 회차에서만 보인다.
    if (round !== latest) return e;
    const qr = el("figure", "qr");
    const img = el("img"); img.src = "qr/" + page + ".png"; img.alt = "이 전시실 주소 QR";
    img.width = 132; img.height = 132;
    qr.append(img, el("figcaption", "", "휴대폰으로 열기"));
    e.append(qr);
    return e;
  }

  const colsFor = w => page === "students"
    ? (w >= 1200 ? 5 : w >= 900 ? 4 : w >= 620 ? 3 : w >= 400 ? 2 : 1)
    : (w >= 1200 ? 4 : w >= 700 ? 2 : 1);

  let lastCols = 0;
  function render() {
    const cols = colsFor(window.innerWidth);
    if (cols === lastCols) return;
    lastCols = cols;
    gallery.textContent = "";
    const items = round[page].map(page === "students" ? studentSpot : teamSpot);
    // 마지막 줄에 한두 점만 남지 않게 줄마다 고르게 나눈다 (11점이면 4·4·3, 13점이면 5·4·4)
    const rows = Math.max(1, Math.ceil(items.length / cols));
    const base = Math.floor(items.length / rows), extra = items.length % rows;
    const perRow = Math.max(1, base + (extra ? 1 : 0));
    for (let r = 0, i = 0; r < rows; r++) {
      const count = base + (r < extra ? 1 : 0);
      const room = el("section", "room"), wall = el("div", "wall");
      wall.style.setProperty("--cols", perRow);
      if (r === 0) wall.append(entrance());
      wall.append(...items.slice(i, i + count));
      if (!items.length) wall.append(el("p", "none", "작품 준비 중"));
      room.append(el("div", "ceiling"), wall, el("div", "floor"));
      gallery.append(room);
      i += count;
    }
  }
  render();
  window.addEventListener("resize", render);

  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600));
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
