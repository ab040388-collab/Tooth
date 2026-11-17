# stock-studio：AI 圖庫素材生產線

這是一套把 AI 圖片「批量生成 → 品質檢查 → 標題與關鍵字 → 上架 CSV」串成一條流程的工具，適用於 Adobe Stock、Freepik 和 Wirestock。
經營策略請先看 **[PLAYBOOK.md](PLAYBOOK.md)**。

## 安裝

```bash
cd stock-studio
pip install -r requirements.txt   # 只需要 Pillow
```

## 五個步驟

```bash
# 1. 看有哪些題材庫
python -m stockgen niches

# 2. 產生一批 prompt（同時自動產生標題、關鍵字、分類）
python -m stockgen prompts --niche tech-backgrounds --count 50 --out batches/2026-11-w3

# 3. 生成圖片（擇一）
export REPLICATE_API_TOKEN=...      # FLUX 1.1 Pro
python -m stockgen generate batches/2026-11-w3 --provider replicate --limit 10
#    或 export OPENAI_API_KEY=... 後使用 --provider openai
#    或手動用 Midjourney 等工具生成，檔名存成 <id>.png 放到 batches/.../raw/

# 4. 品質檢查並轉成上架用的 JPEG（sRGB、至少 4MP，不足會自動放大）
python -m stockgen qc batches/2026-11-w3
#    → 接著人工 100% 放大檢查 final/，把壞掉的圖刪掉（並刪除 CSV 中對應的列）

# 5. 輸出上架用的 CSV
python -m stockgen export batches/2026-11-w3 --model "Flux 1.1 Pro"
#    → upload_adobe.csv / upload_freepik.csv / upload_generic.csv
```

上傳時，把 `final/*.jpg` 傳到平台，再到平台後台匯入對應的 CSV，標題和關鍵字就會自動帶入。
在 Adobe Stock 上，記得勾選「Created using generative AI」。

## 批次資料夾結構

```
batches/<名稱>/
  manifest.jsonl     每張圖的 prompt / 標題 / 關鍵字 / 狀態（prompted → generated → final / rejected）
  raw/               原始生成圖
  final/             上架用 JPEG
  upload_*.csv       各平台的 metadata
```

`generate` 每完成一張圖就存一次進度，中斷後重跑會跳過已經生成的圖。

## 新增題材

編輯 `stockgen/niches.json`，每個題材包含以下欄位：
- `template`：prompt 模板，用 `{slot}` 帶入
- `title_template`：標題模板，可用 `{Slot}`（首字大寫）、`{slot_short}` 和自訂欄位（例如 `{concept}`）
- `slots`：每個選項的 `text` 和對應的關鍵字 `kw`
- `base_keywords`：整個題材共用的關鍵字
- `category`：Adobe Stock 分類代號（見 `stockgen/export.py`）

關鍵字的排列順序為「主體 → 其他選項 → 共用關鍵字」，因為 Adobe 前 10 個關鍵字的權重最高。

## 測試

```bash
python -m unittest discover -s tests
```
