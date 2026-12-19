"""Validate the public thesis-idea catalog using Python's standard library."""
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIELDS = {"graf", "kombinatorika", "optimasi", "fuzzy"}
DIFFICULTIES = {"dasar", "menengah", "lanjut"}
STATUSES = {"draft", "ready", "archived"}
DATA_TYPES = {"tidak-diperlukan", "sintetis", "terbuka", "perlu-izin", "belum-dipastikan"}
TEXT_FIELDS = ("title", "summary", "object", "importance", "potential", "minimum_output")
KEYS = {
    "id", "title", "slug", "path", "primary_field", "fields", "summary",
    "object", "importance", "potential", "minimum_output", "difficulty",
    "status", "data", "tags", "prerequisites", "created", "updated",
}
HEADINGS = (
    "Inti Ide", "Objek Penelitian", "Mengapa Masalah Ini Penting?", "Rumusan Masalah",
    "Ruang Lingkup", "Arah Metode", "Data dan Perangkat", "Prasyarat", "Luaran Minimum",
    "Potensi Temuan", "Kelayakan untuk S1", "Bacaan Awal", "Pertanyaan Terbuka", "Riwayat Revisi",
)
# Potongan teks template yang menandakan bagian belum diisi.
PLACEHOLDERS = ("YYYY-MM-DD", "S1-0000", "[Judul Sementara", "[Catat ide pemilik", "[satu pertanyaan yang dapat dijawab", "[Dugaan hasil")
errors = []
def check(test, message):
    if not test:
        errors.append(message)
    return bool(test)

def valid_string(value):
    return isinstance(value, str) and bool(value.strip())

def valid_date(value):
    try:
        return isinstance(value, str) and date.fromisoformat(value).isoformat() == value
    except ValueError:
        return False

def string_list(value):
    return isinstance(value, list) and all(valid_string(v) for v in value)

def main():
    try:
        catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        print(f"Catalog could not be read: {exc}", file=sys.stderr)
        return 1
    if not isinstance(catalog, dict) or catalog.get("schema_version") != 1 or not isinstance(catalog.get("ideas"), list):
        print("Catalog must have schema_version 1 and an ideas array.", file=sys.stderr)
        return 1
    ids, paths = set(), set()
    for position, idea in enumerate(catalog["ideas"], 1):
        prefix = f"entry {position}"
        if not check(isinstance(idea, dict), f"{prefix}: not an object"):
            continue
        if not check(set(idea) == KEYS, f"{prefix}: missing/unknown keys: {sorted(KEYS ^ set(idea))}"):
            continue
        ident = idea["id"]
        slug = idea["slug"]
        if not check(isinstance(ident, str) and re.fullmatch(r"S1-[0-9]{4,}", ident) and int(ident[3:]) >= 1, f"{prefix}: invalid ID"):
            continue
        prefix = ident
        check(ident not in ids, f"{prefix}: duplicate ID")
        ids.add(ident)
        if not check(isinstance(slug, str) and bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug)), f"{prefix}: invalid slug"):
            continue
        expected_path = f"ideas/{ident}-{slug}.md"
        if not check(idea["path"] == expected_path, f"{prefix}: path must equal {expected_path}"):
            continue
        check(expected_path not in paths, f"{prefix}: duplicate path")
        paths.add(expected_path)
        for key in TEXT_FIELDS:
            check(valid_string(idea[key]), f"{prefix}: empty or invalid {key}")
        category = idea["primary_field"]
        check(isinstance(category, str) and category in FIELDS, f"{prefix}: invalid primary field")
        if check(string_list(idea["fields"]) and bool(idea["fields"]), f"{prefix}: fields must be a nonempty string array"):
            check(idea["fields"][0] == category and set(idea["fields"]) <= FIELDS, f"{prefix}: fields/primary mismatch")
            check(len(set(idea["fields"])) == len(idea["fields"]), f"{prefix}: duplicate field")
        for key, allowed in (("difficulty", DIFFICULTIES), ("status", STATUSES), ("data", DATA_TYPES)):
            check(isinstance(idea[key], str) and idea[key] in allowed, f"{prefix}: invalid {key}")
        if check(string_list(idea["prerequisites"]) and bool(idea["prerequisites"]), f"{prefix}: prerequisites must be a nonempty string array"):
            check(len(set(idea["prerequisites"])) == len(idea["prerequisites"]), f"{prefix}: duplicate prerequisite")
        if check(string_list(idea["tags"]), f"{prefix}: invalid tags"):
            check(len(set(idea["tags"])) == len(idea["tags"]), f"{prefix}: duplicate tag")
        dates_ok = check(valid_date(idea["created"]) and valid_date(idea["updated"]), f"{prefix}: invalid dates")
        if dates_ok:
            check(idea["updated"] >= idea["created"], f"{prefix}: updated before created")
        path = ROOT / expected_path
        if not check(path.is_file(), f"{prefix}: Markdown file missing"):
            continue
        text = path.read_text(encoding="utf-8")
        check(text.splitlines()[:1] == ["# " + str(idea["title"])], f"{prefix}: title does not match Markdown")
        for label, key in (("ID", "id"), ("Bidang utama", "primary_field"), ("Tingkat kesulitan", "difficulty"), ("Status", "status"), ("Data", "data"), ("Dibuat", "created"), ("Diperbarui", "updated")):
            check(f"| {label} | {idea[key]} |" in text, f"{prefix}: Markdown metadata mismatch: {label}")
        for heading in HEADINGS:
            check(f"## {heading}" in text.splitlines(), f"{prefix}: missing heading: {heading}")
        for marker in PLACEHOLDERS:
            check(marker not in text, f"{prefix}: unfilled template placeholder: {marker}")
    actual = {p.relative_to(ROOT).as_posix() for p in (ROOT / "ideas").glob("S1-*.md")}
    for missing in sorted(actual - paths):
        errors.append(f"Unindexed idea Markdown: {missing}")
    if errors:
        print("\n".join(f"ERROR: {error}" for error in errors), file=sys.stderr)
        return 1
    print(f"Catalog valid: {len(catalog['ideas'])} idea(s).")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
