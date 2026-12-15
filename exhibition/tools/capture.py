# -*- coding: utf-8 -*-
"""data.js 의 학생·팀 주소를 열어 첫 화면을 shots/<id>.webp 로 저장한다.

사용법 (aicamp/exhibition 폴더에서):
    python tools/capture.py            # 캡처가 없는 것만
    python tools/capture.py --all      # 전부 다시 (manualShot 은 건너뜀)
    python tools/capture.py kim-juno   # 고른 id 만

Edge 또는 Chrome 과 Pillow 가 필요하다. 브라우저 경로는 환경변수 EXHIBITION_BROWSER 로 바꿀 수 있다.
"""
import io
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "shots")
WINDOW = (1280, 800)          # 캡처할 창 크기 (16:10)
OUT_SIZE = (960, 600)         # 저장 크기
WAIT_MS = int(os.environ.get("EXHIBITION_WAIT_MS", "8000"))
BROWSERS = [
    os.environ.get("EXHIBITION_BROWSER", ""),
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]


def entries():
    """data.js 에서 id(또는 팀 이름)·url·manualShot 을 줄 단위로 읽는다."""
    text = io.open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
    found, team_no = [], 0
    for line in text.splitlines():
        if line.lstrip().startswith(("*", "/*", "//")):
            continue
        url = re.search(r'\burl:\s*"([^"]*)"', line)
        if not url:
            continue
        sid = re.search(r'\bid:\s*"([^"]+)"', line)
        if sid:
            key = sid.group(1)
        else:
            team_no += 1
            key = "team-%d" % team_no
        found.append((key, url.group(1), "manualShot: true" in line))
    return found


def capture(browser, key, url):
    with tempfile.TemporaryDirectory() as tmp:
        png = os.path.join(tmp, "shot.png")
        subprocess.run(
            [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
             "--window-size=%d,%d" % WINDOW, "--virtual-time-budget=%d" % WAIT_MS,
             "--screenshot=" + png, url],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
        if not os.path.exists(png):
            return False
        img = Image.open(png).convert("RGB").resize(OUT_SIZE, Image.LANCZOS)
        img.save(os.path.join(SHOTS, key + ".webp"), "WEBP", quality=82, method=6)
    return True


def main():
    browser = next((b for b in BROWSERS if b and os.path.exists(b)), None)
    if not browser:
        sys.exit("Edge 또는 Chrome 을 찾지 못했습니다. EXHIBITION_BROWSER 로 경로를 지정하세요.")
    os.makedirs(SHOTS, exist_ok=True)
    args = sys.argv[1:]
    redo_all = "--all" in args
    only = [a for a in args if not a.startswith("--")]
    failed = []
    for key, url, manual in entries():
        out = os.path.join(SHOTS, key + ".webp")
        if not url:
            continue
        if only and key not in only:
            continue
        if not only and (manual or (os.path.exists(out) and not redo_all)):
            print("건너뜀  ", key)
            continue
        ok = False
        try:
            ok = capture(browser, key, url)
        except Exception as err:  # 한 곳이 실패해도 나머지는 계속
            print("오류    ", key, err)
        print("저장    " if ok else "실패    ", key, url)
        if not ok:
            failed.append(key)
    if failed:
        print("\n열리지 않은 주소:", ", ".join(failed))


if __name__ == "__main__":
    main()
