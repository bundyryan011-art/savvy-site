#!/usr/bin/env python3
"""Build Privacy and Terms HTML from legal-src markdown (version 2026-11-29)."""
from __future__ import annotations

import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "legal-src"

import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from site_config import CONTACT_EMAIL

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <meta name="description" content="{desc}">
  <title>{title}</title>
  <link rel="canonical" href="{canonical}">
  <link rel="icon" type="image/png" sizes="32x32" href="../assets/favicon-32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="../assets/favicon-48.png">
  <link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">
  <link rel="stylesheet" href="../site.css">
</head>
<body class="legal-page">
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="../">
        <img src="../assets/logo-128.png" width="32" height="32" alt="">
        Savvy
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="../">Home</a>
        <a href="../privacy/"{priv_cur}>Privacy</a>
        <a href="../terms/"{terms_cur}>Terms</a>
      </nav>
    </div>
  </header>
  <main id="main" class="doc">
    <p class="version-banner">Legal version: 2026-11-29. This is the version in effect in the Savvy iPhone app.</p>
    {body}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="links">
        <a href="../terms/">Terms</a>
        <a href="../privacy/">Privacy</a>
        <a href="mailto:{contact}" data-contact-email>{contact}</a>
      </div>
      <p class="copy">© 2026 Savvy, operated by Ryan Bundy. Privacy Policy and Terms of Service version 2026-11-29.</p>
    </div>
  </footer>
</body>
</html>
"""


def inline(text: str) -> str:
    parts: list[str] = []
    pattern = re.compile(
        r"(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))"
    )
    pos = 0
    for m in pattern.finditer(text):
        parts.append(html.escape(text[pos:m.start()]))
        token = m.group(0)
        if token.startswith("**"):
            parts.append(f"<strong>{html.escape(token[2:-2])}</strong>")
        elif token.startswith("`"):
            parts.append(f"<code>{html.escape(token[1:-1])}</code>")
        else:
            label, url = re.match(r"\[([^\]]+)\]\(([^)]+)\)", token).groups()
            parts.append(
                f'<a href="{html.escape(url, quote=True)}">{html.escape(label)}</a>'
            )
        pos = m.end()
    parts.append(html.escape(text[pos:]))
    return "".join(parts)


def is_sep(cells: list[str]) -> bool:
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", c.strip() or "") for c in cells)


def split_row(line: str) -> list[str]:
    row = line.strip()
    if row.startswith("|"):
        row = row[1:]
    if row.endswith("|"):
        row = row[:-1]
    return [c.strip() for c in row.split("|")]


def render(md: str) -> str:
    lines = md.splitlines()
    out: list[str] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(split_row(lines[i]))
                i += 1
            label = "Data table"
            for prev in reversed(out):
                if prev.startswith("<h2>"):
                    label = prev[4:-5] + " table"
                    break
            out.append(
                f'<div class="table-scroll" role="region" tabindex="0" aria-label="{html.escape(label, quote=True)}">'
            )
            out.append("<table>")
            header, *rest = rows
            out.append("<thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in header) + "</tr></thead>")
            out.append("<tbody>")
            for cells in rest:
                if is_sep(cells):
                    continue
                out.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in cells) + "</tr>")
            out.append("</tbody></table>")
            out.append("</div>")
            continue
        if not line.strip():
            i += 1
            continue
        if line.startswith("# "):
            out.append(f"<h1>{inline(line[2:].strip())}</h1>")
            i += 1
            continue
        if line.startswith("## "):
            out.append(f"<h2>{inline(line[3:].strip())}</h2>")
            i += 1
            continue
        if line.startswith("- "):
            out.append("<ul>")
            while i < len(lines) and lines[i].startswith("- "):
                out.append(f"<li>{inline(lines[i][2:].strip())}</li>")
                i += 1
            out.append("</ul>")
            continue
        # paragraph, including continuation lines that are not blank / headings / lists / tables
        block = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].startswith(("#", "- ", "|")):
            block.append(lines[i])
            i += 1
        # legal source uses single line paragraphs; join anyway
        text = " ".join(part.strip() for part in block)
        out.append(f"<p>{inline(text)}</p>")
    return "\n".join(out)


def write(name: str, src: Path, dest: Path, title: str, desc: str, canonical: str, current: str) -> None:
    body = render(src.read_text())
    page = HEAD.format(
        title=html.escape(title),
        desc=html.escape(desc),
        canonical=html.escape(canonical, quote=True),
        body=body,
        contact=html.escape(CONTACT_EMAIL),
        priv_cur=' aria-current="page"' if current == "privacy" else "",
        terms_cur=' aria-current="page"' if current == "terms" else "",
    )
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(page)
    print(f"wrote {dest.relative_to(ROOT)} ({dest.stat().st_size} bytes)")


def main() -> None:
    write(
        "privacy",
        SRC / "privacy-policy.md",
        ROOT / "privacy" / "index.html",
        "Savvy Privacy Policy (version 2026-11-29)",
        "Savvy Privacy Policy, version 2026-11-29, the version in effect in the Savvy iPhone app.",
        "https://bundyryan011-art.github.io/savvy-site/privacy/",
        "privacy",
    )
    write(
        "terms",
        SRC / "terms-of-service.md",
        ROOT / "terms" / "index.html",
        "Savvy Terms of Service (version 2026-11-29)",
        "Savvy Terms of Service, version 2026-11-29, the version in effect in the Savvy iPhone app.",
        "https://bundyryan011-art.github.io/savvy-site/terms/",
        "terms",
    )


if __name__ == "__main__":
    main()
