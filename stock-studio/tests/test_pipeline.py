import csv
import tempfile
import unittest
from pathlib import Path

from PIL import Image, ImageDraw

from stockgen import cli, prompts


class PromptTests(unittest.TestCase):
    def test_batch_unique_and_valid(self):
        items = prompts.generate_batch("tech-backgrounds", 50, seed=1)
        self.assertEqual(len({i["prompt"] for i in items}), 50)
        for it in items:
            self.assertLessEqual(len(it["keywords"]), 49)
            self.assertEqual(len(it["keywords"]), len(set(it["keywords"])))
            self.assertLessEqual(len(it["title"]), 200)
            self.assertNotIn("{", it["prompt"] + it["title"])

    def test_all_niches_render(self):
        for key in prompts.load_niches():
            it = prompts.generate_batch(key, 3, seed=0)[0]
            self.assertTrue(it["title"] and it["keywords"])

    def test_too_many_requested(self):
        with self.assertRaises(ValueError):
            prompts.generate_batch("material-textures", 10_000)


class EndToEndTests(unittest.TestCase):
    def test_qc_and_export(self):
        with tempfile.TemporaryDirectory() as d:
            batch = Path(d) / "b"
            cli.main(["prompts", "--niche", "material-textures", "--count", "3", "--seed", "2", "--out", str(batch)])
            items = prompts.read_manifest(batch)
            # A small gradient image (needs upscaling), a blank one (reject), one missing.
            im = Image.new("RGB", (1024, 1024))
            ImageDraw.Draw(im).rectangle([100, 100, 900, 900], fill=(200, 180, 150))
            im.save(batch / "raw" / f"{items[0]['id']}.png")
            Image.new("RGB", (2400, 1800), (128, 128, 128)).save(batch / "raw" / f"{items[1]['id']}.png")

            cli.main(["qc", str(batch)])
            items = prompts.read_manifest(batch)
            self.assertEqual(items[0]["status"], "final")
            self.assertGreaterEqual(items[0]["final_width"] * items[0]["final_height"], 4_000_000)
            self.assertEqual(items[1]["status"], "rejected")
            self.assertEqual(items[2]["status"], "prompted")

            cli.main(["export", str(batch), "--model", "Flux 1.1 Pro"])
            with open(batch / "upload_adobe.csv", encoding="utf-8") as f:
                rows = list(csv.DictReader(f))
            self.assertEqual(len(rows), 1)
            self.assertEqual(rows[0]["Filename"], f"{items[0]['id']}.jpg")
            self.assertEqual(rows[0]["Category"], "8")
            with open(batch / "upload_freepik.csv", encoding="utf-8") as f:
                rows = list(csv.DictReader(f, delimiter=";"))
            self.assertEqual(rows[0]["Base-Model"], "Flux 1.1 Pro")


if __name__ == "__main__":
    unittest.main()
