"""Stable public entry points printed in the submitted JHU Sample of Work."""
import argparse
import re
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://wybhujk.github.io/"
PAGES = {
    "": ("Yanbin Wang", "Chongqing University"),
    "projects/safe-rl.html": ("Johns Hopkins", "Assetto Corsa"),
    "competition/index.html": ("VEX U", "World Championship"),
    "projects/humanoid.html": ("Unitree G1", "Tai Chi"),
}


def read_page(path, args):
    name = path or "index.html"
    if args.online:
        with urlopen(BASE + path, timeout=15) as response:
            if response.status != 200 or response.headers.get_content_type() != "text/html":
                raise ValueError("expected an HTML page with HTTP 200")
            if not response.url.startswith(BASE):
                raise ValueError("redirect outside the personal site")
            return response.read().decode("utf-8")
    if args.rev:
        return subprocess.check_output(
            ["git", "show", args.rev + ":" + name], cwd=ROOT
        ).decode("utf-8")
    return (ROOT / name).read_text(encoding="utf-8")


def main():
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--online", action="store_true")
    mode.add_argument("--rev", help="Git commit to validate instead of the working tree")
    args = parser.parse_args()
    failed = False
    for path, markers in PAGES.items():
        attempts = 3 if args.online else 1
        for attempt in range(attempts):
            try:
                page = read_page(path, args)
                text = " ".join(re.sub(r"<[^>]+>", " ", page).lower().split())
                if not all(key.lower() in text for key in markers):
                    raise ValueError("unexpected content, expected " + repr(markers))
                print("OK", BASE + path)
                break
            except (OSError, ValueError, subprocess.CalledProcessError) as exc:
                if attempt + 1 == attempts:
                    print("FAIL", BASE + path, exc, file=sys.stderr)
                    failed = True
                else:
                    time.sleep(5)
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
