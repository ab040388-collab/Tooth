"""Write platform-specific metadata CSVs for bulk upload.

Column layouts follow each platform's CSV upload template at the time of writing.
Platforms change these occasionally — download the current template from your
contributor dashboard and compare headers if an upload is refused.
"""
from __future__ import annotations

import csv
from pathlib import Path

ADOBE_CATEGORIES = {
    1: "Animals", 2: "Buildings and Architecture", 3: "Business", 4: "Drinks",
    5: "The Environment", 6: "States of Mind", 7: "Food", 8: "Graphic Resources",
    9: "Hobbies and Leisure", 10: "Industry", 11: "Landscapes", 12: "Lifestyle",
    13: "People", 14: "Plants and Flowers", 15: "Culture and Religion", 16: "Science",
    17: "Social Issues", 18: "Sports", 19: "Technology", 20: "Transport", 21: "Travel",
}


def _ready(items: list[dict]) -> list[dict]:
    return [it for it in items if it.get("status") == "final" and it.get("final_file")]


def write_adobe(items: list[dict], dest: Path) -> int:
    """Adobe Stock: Filename,Title,Keywords,Category,Releases (max 49 keywords)."""
    rows = _ready(items)
    with open(dest, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
        for it in rows:
            w.writerow([it["final_file"], it["title"][:200], ", ".join(it["keywords"][:49]),
                        it.get("category") or "", ""])
    return len(rows)


def write_freepik(items: list[dict], dest: Path, model: str = "") -> int:
    """Freepik contributor CSV: semicolon-separated, includes prompt + base model for AI content."""
    rows = _ready(items)
    with open(dest, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";", quoting=csv.QUOTE_ALL)
        w.writerow(["File name", "Title", "Keywords", "Prompt", "Base-Model"])
        for it in rows:
            w.writerow([it["final_file"], it["title"][:100], ", ".join(it["keywords"][:50]),
                        it["prompt"], model or it.get("model", "")])
    return len(rows)


def write_generic(items: list[dict], dest: Path) -> int:
    """Generic sheet (Wirestock / record keeping): one row per asset with everything."""
    rows = _ready(items)
    with open(dest, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["filename", "title", "keywords", "category", "prompt", "model", "niche"])
        for it in rows:
            w.writerow([it["final_file"], it["title"], ", ".join(it["keywords"]),
                        ADOBE_CATEGORIES.get(it.get("category"), ""), it["prompt"],
                        it.get("model", ""), it["niche"]])
    return len(rows)


WRITERS = {"adobe": write_adobe, "freepik": write_freepik, "generic": write_generic}
