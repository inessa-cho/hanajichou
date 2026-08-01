#!/usr/bin/env python3
"""Generate/resume 花字帖 kanji data with the OpenAI Responses API.

Run from the project root. The script:
1. Reads existing KANJI_DATA from src/data/kanji.ts using Bun.
2. Resumes from data/kanji-generation.checkpoint.json if present.
3. Generates small structured batches.
4. Saves after every successful batch.
5. Rewrites src/data/kanji.ts as one self-contained TypeScript file.
"""

from __future__ import annotations

import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from typing import Literal

from openai import OpenAI
from pydantic import BaseModel, Field, model_validator

PROJECT_ROOT = Path(os.getenv("PROJECT_ROOT", ".")).resolve()
KANJI_TS = PROJECT_ROOT / "src/data/kanji.ts"
CHECKPOINT = PROJECT_ROOT / "data/kanji-generation.checkpoint.json"
TARGET_TOTAL = int(os.getenv("TARGET_TOTAL", "300"))  # existing + generated
BATCH_SIZE = int(os.getenv("BATCH_SIZE", "10"))
MODEL = os.getenv("OPENAI_MODEL", "gpt-5.6")
MAX_RETRIES = int(os.getenv("MAX_RETRIES", "5"))


class KanjiWord(BaseModel):
    word: str
    reading: str
    meaning: str


class KanjiExample(BaseModel):
    japanese: str
    reading: str
    korean: str


class KanjiItem(BaseModel):
    id: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    kanji: str = Field(min_length=1, max_length=1)
    level: Literal["N4", "N3"]
    koreanMeaning: str
    onyomi: list[str]
    kunyomi: list[str]
    words: list[KanjiWord]
    examples: list[KanjiExample]

    @model_validator(mode="after")
    def validate_content(self) -> "KanjiItem":
        if len(self.words) != 3:
            raise ValueError("words must contain exactly 3 items")
        if len(self.examples) != 2:
            raise ValueError("examples must contain exactly 2 items")
        if any(self.kanji not in word.word for word in self.words):
            raise ValueError("every representative word must contain the target kanji")
        if any(self.kanji not in ex.japanese for ex in self.examples):
            raise ValueError("every example must contain the target kanji")
        return self


class KanjiBatch(BaseModel):
    items: list[KanjiItem]


def atomic_write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(text, encoding="utf-8")
    temp.replace(path)


def read_existing_from_ts() -> list[dict]:
    if not KANJI_TS.exists():
        raise FileNotFoundError(f"Missing {KANJI_TS}")

    js = (
        f'import {{ KANJI_DATA }} from {json.dumps(str(KANJI_TS))}; '
        'process.stdout.write(JSON.stringify(KANJI_DATA));'
    )
    try:
        result = subprocess.run(
            ["bun", "-e", js],
            cwd=PROJECT_ROOT,
            check=True,
            capture_output=True,
            text=True,
        )
        data = json.loads(result.stdout)
        if not isinstance(data, list):
            raise ValueError("KANJI_DATA is not an array")
        return data
    except FileNotFoundError as exc:
        raise RuntimeError("Bun is required to read the existing src/data/kanji.ts") from exc
    except subprocess.CalledProcessError as exc:
        raise RuntimeError(f"Could not import kanji.ts:\n{exc.stderr}") from exc


def load_checkpoint(existing: list[dict]) -> list[dict]:
    if not CHECKPOINT.exists():
        return existing
    saved = json.loads(CHECKPOINT.read_text(encoding="utf-8"))
    if not isinstance(saved, list):
        raise ValueError(f"Invalid checkpoint: {CHECKPOINT}")

    # Keep checkpoint order, but restore any existing TS entries missing from it.
    by_kanji = {item["kanji"]: item for item in saved}
    for item in existing:
        by_kanji.setdefault(item["kanji"], item)
    return list(by_kanji.values())


def save_checkpoint(items: list[dict]) -> None:
    atomic_write(
        CHECKPOINT,
        json.dumps(items, ensure_ascii=False, indent=2) + "\n",
    )


def ts_literal(items: list[dict]) -> str:
    data = json.dumps(items, ensure_ascii=False, indent=2)
    return f'''export type KanjiWord = {{ word: string; reading: string; meaning: string }};
export type KanjiExample = {{ japanese: string; reading: string; korean: string }};
export type Kanji = {{
  id: string;
  kanji: string;
  level: "N4" | "N3";
  koreanMeaning: string;
  onyomi: string[];
  kunyomi: string[];
  words: KanjiWord[];
  examples: KanjiExample[];
}};

export const KANJI_DATA: Kanji[] = {data};
'''


def write_kanji_ts(items: list[dict]) -> None:
    atomic_write(KANJI_TS, ts_literal(items))


def level_counts(items: list[dict]) -> dict[str, int]:
    return {
        "N4": sum(1 for x in items if x.get("level") == "N4"),
        "N3": sum(1 for x in items if x.get("level") == "N3"),
    }


def choose_batch_plan(items: list[dict], count: int) -> tuple[int, int]:
    """Aim for an approximately even N4/N3 split."""
    counts = level_counts(items)
    n4 = 0
    n3 = 0
    for _ in range(count):
        if counts["N4"] + n4 <= counts["N3"] + n3:
            n4 += 1
        else:
            n3 += 1
    return n4, n3


def build_prompt(items: list[dict], batch_count: int) -> str:
    existing_chars = "、".join(x["kanji"] for x in items)
    n4_count, n3_count = choose_batch_plan(items, batch_count)
    return f"""
Generate exactly {batch_count} NEW Japanese kanji study entries for a Korean learner.
Generate exactly {n4_count} N4 entries and {n3_count} N3 entries.

Already used kanji (never repeat any of these):
{existing_chars}

Requirements:
- Each target must be exactly one kanji character.
- Use commonly taught JLPT N4/N3 kanji; exclude obvious N5 basics and N2+ specialist kanji.
- `koreanMeaning` must be a natural Korean hun-eum label, e.g. "고요할 정".
- `onyomi`: common on-yomi only, written in katakana. Use [] if none is useful.
- `kunyomi`: common kun-yomi stems/readings only, written in hiragana. Do not use dots such as た.べる.
- Exactly 3 useful modern words per kanji. Every word must contain the target kanji.
- Exactly 2 natural examples per kanji. Every Japanese example must contain the target kanji.
- Example 1 should be relatively easy; example 2 may be N3-level.
- `reading` must provide the complete sentence reading, with readable spaces, preserving punctuation.
- Korean translations must be natural and faithful.
- IDs must be unique lowercase ASCII slugs with letters, digits, and hyphens only.
- Do not output explanations. Return only data matching the schema.
- Before returning, internally verify readings, word usage, Korean meaning, level, and duplicates.
""".strip()


def generate_batch(client: OpenAI, items: list[dict], count: int) -> list[dict]:
    prompt = build_prompt(items, count)
    response = client.responses.parse(
        model=MODEL,
        input=[
            {
                "role": "system",
                "content": (
                    "You are a meticulous Japanese-language curriculum editor. "
                    "Accuracy and natural usage are more important than creativity."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        text_format=KanjiBatch,
    )
    parsed = response.output_parsed
    if parsed is None:
        raise RuntimeError("The model returned no parsed structured output")
    if len(parsed.items) != count:
        raise ValueError(f"Expected {count} items, received {len(parsed.items)}")
    return [item.model_dump() for item in parsed.items]


def filter_new(batch: list[dict], current: list[dict]) -> list[dict]:
    used_kanji = {x["kanji"] for x in current}
    used_ids = {x["id"] for x in current}
    accepted: list[dict] = []
    for item in batch:
        if item["kanji"] in used_kanji or item["id"] in used_ids:
            continue
        used_kanji.add(item["kanji"])
        used_ids.add(item["id"])
        accepted.append(item)
    return accepted


def main() -> int:
    if not os.getenv("OPENAI_API_KEY"):
        print("OPENAI_API_KEY is not set", file=sys.stderr)
        return 2

    existing = read_existing_from_ts()
    items = load_checkpoint(existing)

    # Normalize accidental duplicates from earlier interrupted/manual runs.
    deduped: list[dict] = []
    seen: set[str] = set()
    for item in items:
        if item["kanji"] not in seen:
            seen.add(item["kanji"])
            deduped.append(item)
    items = deduped

    save_checkpoint(items)
    write_kanji_ts(items)

    print(f"Project: {PROJECT_ROOT}")
    print(f"Model: {MODEL}")
    print(f"Current: {len(items)} / {TARGET_TOTAL} {level_counts(items)}")

    client = OpenAI()

    while len(items) < TARGET_TOTAL:
        remaining = TARGET_TOTAL - len(items)
        requested = min(BATCH_SIZE, remaining)

        for attempt in range(1, MAX_RETRIES + 1):
            try:
                print(f"Generating {requested} items (attempt {attempt}/{MAX_RETRIES})...")
                raw_batch = generate_batch(client, items, requested)
                accepted = filter_new(raw_batch, items)
                if not accepted:
                    raise ValueError("Batch contained no new unique entries")

                items.extend(accepted[:remaining])
                save_checkpoint(items)
                write_kanji_ts(items)
                print(f"Saved: {len(items)} / {TARGET_TOTAL} {level_counts(items)}")
                break
            except KeyboardInterrupt:
                print("\nInterrupted. Progress was already saved after the last batch.")
                return 130
            except Exception as exc:
                print(f"Batch failed: {exc}", file=sys.stderr)
                if attempt == MAX_RETRIES:
                    print("Stopping safely; rerun the same command to resume.", file=sys.stderr)
                    return 1
                time.sleep(min(2**attempt, 30))

    print(f"Done. Wrote {len(items)} entries to {KANJI_TS}")
    print(f"Checkpoint kept at {CHECKPOINT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
