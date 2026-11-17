"""stockgen CLI: niches -> prompts -> generate -> qc -> export."""
from __future__ import annotations

import argparse
import sys
import time
from pathlib import Path

from . import export, prompts, qc


def cmd_niches(args) -> int:
    for key, n in prompts.load_niches().items():
        combos = 1
        for opts in n["slots"].values():
            combos *= len(opts)
        print(f"{key:20s} {n['label']}  (可產生 {combos} 種不重複組合)")
    return 0


def cmd_prompts(args) -> int:
    items = prompts.generate_batch(args.niche, args.count, seed=args.seed)
    path = prompts.write_manifest(Path(args.out), items)
    (Path(args.out) / "raw").mkdir(exist_ok=True)
    print(f"wrote {len(items)} prompts -> {path}")
    print(f"next: generate images into {Path(args.out) / 'raw'}/<id>.png "
          f"(stockgen generate, or manually from Midjourney etc.)")
    return 0


def cmd_generate(args) -> int:
    from .providers import PROVIDERS
    batch = Path(args.batch)
    items = prompts.read_manifest(batch)
    raw = batch / "raw"
    raw.mkdir(exist_ok=True)
    gen = PROVIDERS[args.provider]
    done = 0
    for it in items:
        if args.limit and done >= args.limit:
            break
        if qc.find_raw(raw, it["id"]):
            continue
        print(f"[{it['id']}] generating via {args.provider} ...", flush=True)
        try:
            out = gen(it["prompt"], it["aspect"], raw / it["id"])
        except Exception as e:  # keep the batch going; record the failure
            print(f"  failed: {e}", file=sys.stderr)
            it["status"] = "failed"
            it["error"] = str(e)
            continue
        it.update(status="generated", raw_file=out.name, model=args.provider)
        done += 1
        prompts.write_manifest(batch, items)  # checkpoint after each image
        time.sleep(args.delay)
    prompts.write_manifest(batch, items)
    print(f"generated {done} images")
    return 0


def cmd_qc(args) -> int:
    batch = Path(args.batch)
    items = prompts.read_manifest(batch)
    raw, final = batch / "raw", batch / "final"
    min_px = int(args.min_mp * 1_000_000)
    ok = missing = 0
    for it in items:
        src = qc.find_raw(raw, it["id"])
        if not src:
            missing += 1
            continue
        issues = [i for i in qc.check_image(src, min_px) if not i.startswith("resolution")
                  and not i.startswith("color mode")]
        if issues:
            it.update(status="rejected", qc_issues=issues)
            print(f"[{it['id']}] REJECT: {'; '.join(issues)}")
            continue
        info = qc.finalize(src, final / f"{it['id']}.jpg", min_px)
        it.update(status="final", final_file=f"{it['id']}.jpg", **{f"final_{k}": v for k, v in info.items()})
        ok += 1
        note = f" (upscaled x{info['upscale']})" if info["upscale"] > 1 else ""
        print(f"[{it['id']}] ok {info['width']}x{info['height']}{note}")
    prompts.write_manifest(batch, items)
    print(f"\nfinal: {ok}  rejected: {sum(1 for i in items if i['status']=='rejected')}  missing raw: {missing}")
    print("IMPORTANT: still eyeball every image at 100% zoom (hands, text artifacts, logos, warped lines).")
    return 0


def cmd_export(args) -> int:
    batch = Path(args.batch)
    items = prompts.read_manifest(batch)
    for platform in args.platform:
        dest = batch / f"upload_{platform}.csv"
        kwargs = {"model": args.model} if platform == "freepik" else {}
        n = export.WRITERS[platform](items, dest, **kwargs)
        print(f"{platform}: {n} rows -> {dest}")
    return 0


def main(argv=None) -> int:
    p = argparse.ArgumentParser(prog="stockgen", description="AI stock asset pipeline")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("niches", help="list niche libraries").set_defaults(fn=cmd_niches)

    s = sub.add_parser("prompts", help="create a batch manifest of prompts + metadata")
    s.add_argument("--niche", required=True)
    s.add_argument("--count", type=int, default=20)
    s.add_argument("--seed", type=int)
    s.add_argument("--out", required=True, help="batch directory")
    s.set_defaults(fn=cmd_prompts)

    s = sub.add_parser("generate", help="call an image API for each prompt")
    s.add_argument("batch")
    s.add_argument("--provider", choices=["openai", "replicate"], required=True)
    s.add_argument("--limit", type=int, default=0, help="max images this run (0 = all)")
    s.add_argument("--delay", type=float, default=1.0, help="seconds between calls")
    s.set_defaults(fn=cmd_generate)

    s = sub.add_parser("qc", help="check images and write upload-ready JPEGs to final/")
    s.add_argument("batch")
    s.add_argument("--min-mp", type=float, default=4.0, help="minimum megapixels (Adobe: 4)")
    s.set_defaults(fn=cmd_qc)

    s = sub.add_parser("export", help="write bulk-upload metadata CSVs")
    s.add_argument("batch")
    s.add_argument("--platform", nargs="+", choices=list(export.WRITERS), default=["adobe", "freepik", "generic"])
    s.add_argument("--model", default="", help="model name for Freepik's Base-Model column, e.g. 'Flux 1.1 Pro'")
    s.set_defaults(fn=cmd_export)

    args = p.parse_args(argv)
    return args.fn(args)
