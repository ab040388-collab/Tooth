"""Image generation back-ends. Only stdlib (urllib) is used so no SDK install is needed.

Set the API key in an environment variable:
  OPENAI_API_KEY      for --provider openai     (gpt-image-1)
  REPLICATE_API_TOKEN for --provider replicate  (FLUX 1.1 Pro by default)

Always confirm the provider's current terms allow commercial resale of outputs.
"""
from __future__ import annotations

import base64
import json
import os
import urllib.request
from pathlib import Path

OPENAI_SIZES = {"1:1": "1024x1024", "3:2": "1536x1024", "16:9": "1536x1024", "2:3": "1024x1536"}


def _post_json(url: str, payload: dict, headers: dict, timeout: int = 300) -> dict:
    req = urllib.request.Request(
        url, data=json.dumps(payload).encode(), method="POST",
        headers={"Content-Type": "application/json", **headers},
    )
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read())


def _download(url: str, dest: Path) -> None:
    with urllib.request.urlopen(url, timeout=300) as r, open(dest, "wb") as f:
        f.write(r.read())


def _require_env(name: str) -> str:
    val = os.environ.get(name)
    if not val:
        raise RuntimeError(f"environment variable {name} is not set")
    return val


def generate_openai(prompt: str, aspect: str, dest: Path, model: str = "gpt-image-1") -> Path:
    key = _require_env("OPENAI_API_KEY")
    data = _post_json(
        "https://api.openai.com/v1/images/generations",
        {"model": model, "prompt": prompt, "size": OPENAI_SIZES.get(aspect, "1536x1024"),
         "quality": "high", "n": 1},
        {"Authorization": f"Bearer {key}"},
    )
    dest = dest.with_suffix(".png")
    dest.write_bytes(base64.b64decode(data["data"][0]["b64_json"]))
    return dest


def generate_replicate(prompt: str, aspect: str, dest: Path,
                       model: str = "black-forest-labs/flux-1.1-pro") -> Path:
    token = _require_env("REPLICATE_API_TOKEN")
    data = _post_json(
        f"https://api.replicate.com/v1/models/{model}/predictions",
        {"input": {"prompt": prompt, "aspect_ratio": aspect, "output_format": "png",
                   "safety_tolerance": 2}},
        {"Authorization": f"Bearer {token}", "Prefer": "wait"},
    )
    if data.get("status") != "succeeded":
        raise RuntimeError(f"replicate prediction not finished: {data.get('status')} {data.get('error')}")
    out = data["output"]
    url = out[0] if isinstance(out, list) else out
    dest = dest.with_suffix(".png")
    _download(url, dest)
    return dest


PROVIDERS = {"openai": generate_openai, "replicate": generate_replicate}
