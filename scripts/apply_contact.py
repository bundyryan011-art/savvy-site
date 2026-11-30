#!/usr/bin/env python3
"""Write CONTACT_EMAIL from site_config.py into index.html."""
from __future__ import annotations

import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from site_config import CONTACT_EMAIL

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
TOKEN = "data-contact-email"


def main() -> None:
    text = INDEX.read_text()
    email = CONTACT_EMAIL
    # Any mailto: that belongs to a data-contact-email element
    text = re.sub(
        rf'(data-contact-email(?:="[^"]*")?[^>]*href="mailto:)[^"?]+',
        rf"\g<1>{email}",
        text,
    )
    text = re.sub(
        rf'(href="mailto:)[^"?]+([^"]*"[^>]*data-contact-email)',
        rf"\g<1>{email}\2",
        text,
    )
    # Visible address only, when the link text is already an email
    text = re.sub(
        r'(<a[^>]*data-contact-email[^>]*>)[^<@]*@[^<]+(</a>)',
        rf"\g<1>{email}\2",
        text,
    )
    INDEX.write_text(text)
    print(f"applied {email} to {INDEX}")


if __name__ == "__main__":
    main()
