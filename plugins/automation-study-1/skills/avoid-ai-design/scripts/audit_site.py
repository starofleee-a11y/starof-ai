#!/usr/bin/env python3
"""avoid-ai-design — 웹 페이지에서 'AI가 만든 티'가 나는 디자인 패턴을 결정적으로 탐지한다.

의존성 없음. HTML 파일 하나(인라인 <style> 포함) 또는 HTML + CSS 파일들을 받는다.
이 스크립트가 규칙의 단일 진실 원천(SSOT)이다. references/*.md 는 사람이 읽는 설명이다.

사용법:
    python3 audit_site.py index.html
    python3 audit_site.py index.html style.css --json audit.json
    python3 audit_site.py index.html --strict

종료 코드: 0 통과 / 1 경고 / 2 위반(수정 필요) / 3 판정 불가
"""
from __future__ import annotations

import argparse
import colorsys
import json
import re
import sys
from collections import Counter
from dataclasses import dataclass, asdict

# ---------------------------------------------------------------- 사전

HYPE_KO = [
    "혁신적", "획기적", "압도적", "차세대", "올인원", "완벽한", "강력한",
    "놀라운", "최고의", "극대화", "무한", "탁월한", "독보적", "게임 체인저",
    "새로운 시대", "재정의", "그 이상", "한 차원",
]
HYPE_EN = [
    "revolutionary", "cutting-edge", "next-generation", "game-changing",
    "seamlessly", "effortlessly", "unlock the power", "supercharge",
    "transform your", "all-in-one", "blazing fast",
]
EMOJI = re.compile(
    "[\U0001F300-\U0001FAFF\U00002600-\U000027BF\U0001F1E6-\U0001F1FF]"
)
# 보라-인디고 계열 (AI 생성 랜딩페이지의 기본값)
PURPLE_HUE = (238, 300)


@dataclass
class Finding:
    rule: str
    severity: str  # violation | warning | review
    message: str
    evidence: str = ""


def hex_to_hue_sat(h: str):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return None
    try:
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    except ValueError:
        return None
    hh, ll, ss = colorsys.rgb_to_hls(r, g, b)
    return hh * 360, ss, ll


def strip_comments(css: str) -> str:
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def load(paths: list[str]):
    html_parts, css_parts = [], []
    for p in paths:
        try:
            with open(p, encoding="utf-8") as fh:
                raw = fh.read()
        except OSError as exc:
            print(f"파일을 읽을 수 없다: {exc}", file=sys.stderr)
            sys.exit(3)
        if p.lower().endswith((".css",)):
            css_parts.append(raw)
        else:
            html_parts.append(raw)
            css_parts += re.findall(r"<style[^>]*>(.*?)</style>", raw, flags=re.S)
    return "\n".join(html_parts), strip_comments("\n".join(css_parts))


def visible_text(html: str) -> str:
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    t = re.sub(r"&[a-z]+;", " ", t)
    return re.sub(r"\s+", " ", t)


# ---------------------------------------------------------------- 규칙

def check_gradients(css: str) -> list[Finding]:
    fs = []
    grads = re.findall(r"(linear-gradient|radial-gradient)\(([^;{}]*)\)", css)
    purple_grads = []
    for _, body in grads:
        hexes = re.findall(r"#[0-9a-fA-F]{3,6}", body)
        hues = [hex_to_hue_sat(h) for h in hexes]
        hues = [x for x in hues if x]
        purple = [x for x in hues if PURPLE_HUE[0] <= x[0] <= PURPLE_HUE[1] and x[1] > 0.3]
        if len(purple) >= 2:
            purple_grads.append(" → ".join(hexes[:3]))
    if purple_grads:
        fs.append(Finding(
            "AD-1 보라-인디고 그라데이션", "violation",
            "AI가 만든 랜딩페이지의 기본값이다. 브랜드와 무관한 보라 계열 그라데이션은 걷어낸다.",
            " · ".join(purple_grads[:3])))
    if len(grads) >= 6:
        fs.append(Finding(
            "AD-2 그라데이션 남발", "warning",
            "그라데이션이 여섯 곳 이상이다. 하나만 남기고 나머지는 단색으로.",
            f"{len(grads)}건"))
    if re.search(r"background-clip:\s*text|-webkit-background-clip:\s*text", css):
        n = len(re.findall(r"background-clip:\s*text", css))
        fs.append(Finding(
            "AD-3 그라데이션 텍스트", "violation",
            "글자에 그라데이션을 입히는 것은 가장 알아보기 쉬운 AI 생성 신호다. 단색으로 되돌린다.",
            f"{n}건"))
    return fs


def check_glass(css: str) -> list[Finding]:
    fs = []
    n = len(re.findall(r"backdrop-filter:\s*blur", css))
    if n >= 1:
        fs.append(Finding(
            "AD-4 글래스모피즘", "violation" if n >= 3 else "warning",
            "반투명 유리 카드는 2023년 AI 템플릿의 표식이다. 불투명 배경과 얇은 테두리로 바꾼다.",
            f"backdrop-filter {n}건"))
    blobs = re.findall(r"border-radius:\s*50%[^}]*filter:\s*blur|filter:\s*blur[^}]*border-radius:\s*50%", css)
    if blobs:
        fs.append(Finding(
            "AD-5 떠다니는 블롭", "violation",
            "흐릿한 원형 장식은 정보를 나르지 않는다. 지우고 여백으로 둔다.",
            f"{len(blobs)}건"))
    return fs


def check_motion(css: str) -> list[Finding]:
    fs = []
    hovers = re.findall(r"[^{}]*:hover[^{]*\{([^}]*)\}", css)
    lift = [h for h in hovers if re.search(r"translateY\(\s*-", h)]
    if len(lift) >= 2:
        fs.append(Finding(
            "AD-6 카드 들어올리기 hover", "violation",
            "hover 때 위로 떠오르며 그림자가 커지는 동작은 AI 생성 카드의 기본값이다. "
            "테두리나 배경 톤 변화로 바꾼다.",
            f"{len(lift)}개 규칙"))
    names = re.findall(r"@keyframes\s+([\w-]+)", css)
    generic = [n for n in names
               if re.match(r"^(float|fadeIn|fadeInUp|fadeInDown|slideUp|slideIn|pulse|bounce|shimmer|gradient)", n, re.I)]
    if generic:
        fs.append(Finding(
            "AD-7 상투적 등장 애니메이션", "warning",
            "fadeInUp·float 류는 의미 없이 움직임만 더한다. 정말 필요한 곳만 남긴다.",
            " · ".join(generic[:5])))
    return fs


def check_shape(css: str) -> list[Finding]:
    fs = []
    radii = [r for r in re.findall(r"border-radius:\s*([\d.]+)px", css)]
    vals = [float(r) for r in radii]
    big = [v for v in vals if v >= 16]
    if len(big) >= 6:
        fs.append(Finding(
            "AD-8 둥근 모서리 남발", "warning",
            "16px 이상 라운드가 여섯 곳 이상이다. 모든 것이 둥글면 위계가 사라진다.",
            f"{len(big)}건 / 값 {sorted(set(big))[:6]}"))
    shadows = re.findall(r"box-shadow:\s*([^;}]+)", css)
    if len(shadows) >= 8:
        fs.append(Finding(
            "AD-9 그림자 남발", "warning",
            "그림자가 여덟 곳 이상이다. 떠 있는 요소가 많으면 아무것도 떠 있지 않다.",
            f"{len(shadows)}건"))
    centers = len(re.findall(r"text-align:\s*center", css))
    if centers >= 5:
        fs.append(Finding(
            "AD-10 중앙 정렬 남발", "warning",
            "본문까지 가운데로 몰면 읽는 시작점이 사라진다. 문단은 왼쪽 정렬로.",
            f"{centers}건"))
    return fs


def check_layout(html: str, css: str) -> list[Finding]:
    fs = []
    three = len(re.findall(r"grid-template-columns:\s*repeat\(\s*3\s*,", css))
    autofit = len(re.findall(r"repeat\(\s*auto-fit\s*,\s*minmax", css))
    if three + autofit >= 3:
        fs.append(Finding(
            "AD-11 3열 카드 반복", "warning",
            "섹션마다 같은 3열 카드 그리드다. 내용에 맞춰 열 수와 형태를 바꾼다.",
            f"repeat(3) {three}건 · auto-fit {autofit}건"))
    secs = re.findall(r"<section[^>]*>(.*?)</section>", html, flags=re.S | re.I)
    shaped = 0
    for s in secs:
        has_h2 = bool(re.search(r"<h2", s, re.I))
        has_p = bool(re.search(r"<p", s, re.I))
        cards = len(re.findall(r'class="[^"]*(card|feature|item)[^"]*"', s, re.I))
        if has_h2 and has_p and cards >= 3:
            shaped += 1
    if shaped >= 3:
        fs.append(Finding(
            "AD-12 섹션 구조 복제", "violation",
            "제목 + 부제 + 카드 세 장이 모든 섹션에 반복된다. 한 섹션은 다른 형태로 만든다.",
            f"{shaped}개 섹션"))
    return fs


def check_copy(html: str) -> list[Finding]:
    fs = []
    text = visible_text(html)
    low = text.lower()
    ko = [w for w in HYPE_KO if w in text]
    if ko:
        fs.append(Finding(
            "AD-13 과장 카피", "violation",
            "근거 없이 정도를 부풀리는 말이다. 제품이 실제로 하는 일로 바꾼다.",
            " · ".join(ko)))
    en = [w for w in HYPE_EN if w in low]
    if en:
        fs.append(Finding(
            "AD-14 영문 상투 카피", "violation",
            "AI 랜딩페이지 표준 문구다. 삭제하거나 구체적인 동작 설명으로 바꾼다.",
            " · ".join(en)))
    emo = EMOJI.findall(text)
    if emo:
        fs.append(Finding(
            "AD-15 이모지 아이콘", "violation" if len(emo) >= 3 else "warning",
            "이모지를 아이콘 대신 쓰면 AI가 만든 티가 가장 크게 난다. SVG 아이콘이나 텍스트로 바꾼다.",
            "".join(dict.fromkeys(emo))[:12]))
    stats = re.findall(r"\d[\d,]*\s*(?:\+|만|천)\s*(?:명|개|건|회|곳)?|9\d\.\d\s*%|\d{2,3}\s*%", text)
    if stats:
        fs.append(Finding(
            "AD-16 수치 근거 확인", "review",
            "출처 없는 숫자는 지어낸 값으로 읽힌다. 근거가 없으면 지운다.",
            " · ".join(dict.fromkeys(stats))[:80]))
    return fs


def check_type(css: str, html: str) -> list[Finding]:
    fs = []
    fams = re.findall(r"font-family:\s*([^;}]+)", css)
    joined = " ".join(fams).lower()
    trendy = [f for f in ("inter", "poppins", "montserrat", "space grotesk", "plus jakarta")
              if f in joined]
    if trendy and len(set(re.findall(r"font-family:\s*([^;}]+)", css))) <= 1:
        fs.append(Finding(
            "AD-17 단일 유행 서체", "warning",
            "본문과 제목이 같은 유행 서체 하나로만 되어 있다. 크기·굵기 위계나 서체 대비를 준다.",
            " · ".join(trendy)))
    weights = set(re.findall(r"font-weight:\s*(\d{3})", css))
    if len(weights) <= 1 and re.search(r"font-weight", css):
        fs.append(Finding(
            "AD-18 굵기 위계 없음", "warning",
            "굵기가 한 종류뿐이다. 제목과 본문의 대비를 굵기로도 만든다.",
            " · ".join(sorted(weights))))
    return fs


def run(paths: list[str], strict: bool = False):
    html, css = load(paths)
    if not html.strip():
        print("HTML 내용이 비어 있다.", file=sys.stderr)
        sys.exit(3)

    findings: list[Finding] = []
    findings += check_gradients(css)
    findings += check_glass(css)
    findings += check_motion(css)
    findings += check_shape(css)
    findings += check_layout(html, css)
    findings += check_copy(html)
    findings += check_type(css, html)

    counts = Counter(f.severity for f in findings)
    if counts.get("violation"):
        code = 2
    elif counts.get("warning"):
        code = 2 if strict else 1
    else:
        code = 0

    return {
        "files": paths,
        "css_bytes": len(css),
        "counts": dict(counts),
        "findings": [asdict(f) for f in findings],
        "exit": code,
    }, code


def render(rep: dict) -> str:
    out = [f"avoid-ai-design 검수 — {', '.join(rep['files'])}"]
    c = rep["counts"]
    out.append(
        f"위반 {c.get('violation', 0)} · 경고 {c.get('warning', 0)} · "
        f"확인요망 {c.get('review', 0)}"
    )
    out.append("")
    for f in rep["findings"]:
        mark = {"violation": "X", "warning": "!", "review": "?"}[f["severity"]]
        ev = f" — {f['evidence']}" if f["evidence"] else ""
        out.append(f"  {mark} {f['rule']}{ev}")
        out.append(f"      {f['message']}")
    if not rep["findings"]:
        out.append("  탐지된 패턴 없음")
    out.append("")
    verdict = {0: "통과", 1: "경고", 2: "수정 필요"}[rep["exit"]]
    out.append(f"판정: {verdict} (exit {rep['exit']})")
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--json", dest="json_out")
    ap.add_argument("--strict", action="store_true")
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()

    rep, code = run(args.files, args.strict)
    if args.json_out:
        with open(args.json_out, "w", encoding="utf-8") as fh:
            json.dump(rep, fh, ensure_ascii=False, indent=2)
    if not args.quiet:
        print(render(rep))
    sys.exit(code)


if __name__ == "__main__":
    main()
