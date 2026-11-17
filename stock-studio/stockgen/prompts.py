"""Combinatorial prompt builder: niche library -> batch manifest (JSONL)."""
from __future__ import annotations

import itertools
import json
import random
from pathlib import Path

NICHES_FILE = Path(__file__).with_name("niches.json")


def load_niches(path: Path | None = None) -> dict:
    with open(path or NICHES_FILE, encoding="utf-8") as f:
        return json.load(f)


def _render_vars(choice: dict[str, dict]) -> dict[str, str]:
    """Expose each slot as {slot}, {Slot}, {slot_short} plus any extra string fields."""
    out: dict[str, str] = {}
    for slot, opt in choice.items():
        text = opt["text"]
        out[slot] = text
        out[slot.capitalize()] = text[:1].upper() + text[1:]
        out[f"{slot}_short"] = opt.get("short", text)
        for k, v in opt.items():
            if k not in ("text", "short", "kw") and isinstance(v, str):
                out.setdefault(k, v)
    return out


def build_keywords(niche: dict, choice: dict[str, dict], limit: int = 49) -> list[str]:
    """Most specific keywords first (Adobe weights the first ~10), then niche base terms."""
    seen: set[str] = set()
    ordered: list[str] = []
    for kw in itertools.chain(
        choice.get("subject", {}).get("kw", []),
        *(opt.get("kw", []) for slot, opt in choice.items() if slot != "subject"),
        niche.get("base_keywords", []),
    ):
        k = kw.strip().lower()
        if k and k not in seen:
            seen.add(k)
            ordered.append(k)
    return ordered[:limit]


def build_title(niche: dict, choice: dict[str, dict], max_len: int = 200) -> str:
    title = niche["title_template"].format(**_render_vars(choice))
    title = " ".join(title.split())
    return title[:max_len].rstrip(" ,")


def generate_batch(niche_key: str, count: int, seed: int | None = None,
                   niches: dict | None = None) -> list[dict]:
    niches = niches or load_niches()
    if niche_key not in niches:
        raise KeyError(f"unknown niche '{niche_key}'. available: {', '.join(niches)}")
    niche = niches[niche_key]
    slots = niche["slots"]
    names = list(slots)
    total = 1
    for n in names:
        total *= len(slots[n])
    if count > total:
        raise ValueError(f"niche '{niche_key}' only has {total} unique combinations; asked for {count}")

    rng = random.Random(seed)
    picked: set[tuple[int, ...]] = set()
    items = []
    while len(items) < count:
        idx = tuple(rng.randrange(len(slots[n])) for n in names)
        if idx in picked:
            continue
        picked.add(idx)
        choice = {n: slots[n][i] for n, i in zip(names, idx)}
        aspect = rng.choice(niche.get("aspects", ["3:2"]))
        item_id = f"{niche_key}-{len(items) + 1:04d}"
        items.append({
            "id": item_id,
            "niche": niche_key,
            "prompt": niche["template"].format(**_render_vars(choice)),
            "aspect": aspect,
            "title": build_title(niche, choice),
            "keywords": build_keywords(niche, choice),
            "category": niche.get("category"),
            "status": "prompted",
        })
    return items


def read_manifest(batch_dir: Path) -> list[dict]:
    path = Path(batch_dir) / "manifest.jsonl"
    with open(path, encoding="utf-8") as f:
        return [json.loads(line) for line in f if line.strip()]


def write_manifest(batch_dir: Path, items: list[dict]) -> Path:
    batch_dir = Path(batch_dir)
    batch_dir.mkdir(parents=True, exist_ok=True)
    path = batch_dir / "manifest.jsonl"
    with open(path, "w", encoding="utf-8") as f:
        for it in items:
            f.write(json.dumps(it, ensure_ascii=False) + "\n")
    return path
