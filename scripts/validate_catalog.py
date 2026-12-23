"""Validate the public thesis-idea catalog using Python's standard library."""
import json
import sys
from pathlib import Path as _P
sys.path.insert(0, str(_P(__file__).resolve().parent))
from math_check import problems as math_problems
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIELDS = {"graf", "kombinatorika", "optimasi", "fuzzy"}
DIFFICULTIES = {"dasar", "menengah", "lanjut"}
STATUSES = {"draft", "ready", "archived"}
DATA_TYPES = {"tidak-diperlukan", "sintetis", "terbuka", "perlu-izin", "belum-dipastikan"}
TEXT_FIELDS = ("title", "summary", "object", "importance", "potential")
KEYS = {
    "id", "title", "slug", "path", "primary_field", "fields", "summary",
    "object", "importance", "potential", "difficulty",
    "status", "data", "tags", "created", "updated",
}
# Kunci struktur v2 (templates/IDEA.md terbaru). Ide yang memuat `contribution`
# dianggap memakai struktur v2 dan wajib memiliki `exploration` serta heading v2.
OPTIONAL_KEYS = {"contribution", "exploration", "related", "applications"}
HEADINGS = (
    "Inti Ide", "Objek Penelitian", "Mengapa Masalah Ini Penting?", "Contoh Penerapan", "Usulan Rumusan Masalah",
    "Ruang Lingkup", "Arah Metode", "Data dan Perangkat", "Potensi Temuan", "Pertanyaan Terbuka", "Riwayat Revisi",
)
HEADINGS_V2 = (
    "Sekilas", "Masalah Penelitian", "Mengapa Masalah Ini Penting?", "Contoh Penerapan", "Kontribusi yang Diharapkan",
    "Usulan Rumusan Masalah", "Arah Eksplorasi", "Objek Penelitian", "Ruang Lingkup", "Arah Metode",
    "Data dan Perangkat", "Potensi Temuan", "Pertanyaan Terbuka", "Riwayat Revisi",
)
# Label proses/asal ide yang tidak boleh muncul di uraian publik (di luar Riwayat Revisi).
META_PHRASES = re.compile(r"gagasan usulan|usulan awal|bank ide|ide pemilik|berasal dari ide|rancangan ini", re.IGNORECASE)
# Narasi yang menyuruh atau menggambarkan apa yang dilakukan mahasiswa ("mahasiswa dapat ...").
STUDENT_NARRATION = re.compile(r"\bmahasiswa\s+(?:dapat|diharapkan|memilih|cukup|perlu|harus|akan|tidak hanya|bisa|boleh|sebaiknya|wajib|mampu|diminta|mempelajari|mencari|membandingkan|menghitung|menyusun|mengerjakan)\b|\bdiharapkan\s+mahasiswa\b", re.IGNORECASE)
GLANCE_LABELS = ("Masalah:", "Penerapan:", "Ruang eksplorasi:")
# Potongan teks template yang menandakan bagian belum diisi.
PLACEHOLDERS = ("YYYY-MM-DD", "S1-0000", "[Judul Sementara", "[Catat ide pemilik", "[satu pertanyaan yang dapat dijawab", "[Dugaan hasil", "[Satu kalimat", "[Nama cabang]", "[Kontribusi 1", "[Judul menyebut objek", "[Bidang penerapan]")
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
        keys = set(idea)
        if not check(KEYS <= keys <= KEYS | OPTIONAL_KEYS, f"{prefix}: missing/unknown keys: {sorted((KEYS - keys) | (keys - KEYS - OPTIONAL_KEYS))}"):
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
        if check(string_list(idea["tags"]), f"{prefix}: invalid tags"):
            check(len(set(idea["tags"])) == len(idea["tags"]), f"{prefix}: duplicate tag")
        v2 = "contribution" in idea
        if v2:
            check(valid_string(idea["contribution"]), f"{prefix}: empty or invalid contribution")
            check("exploration" in idea and string_list(idea["exploration"]) and len(idea["exploration"]) >= 2,
                  f"{prefix}: v2 entry needs an exploration array with at least 2 items")
        else:
            check(not (keys & {"exploration", "related"}), f"{prefix}: exploration/related require contribution (v2 structure)")
        if "applications" in idea:
            check(string_list(idea["applications"]) and len(idea["applications"]) >= 4, f"{prefix}: applications needs at least 4 items")
        if "related" in idea:
            check(string_list(idea["related"]) and len(set(idea["related"])) == len(idea["related"]) and ident not in idea["related"],
                  f"{prefix}: related must be unique IDs other than itself")
        dates_ok = check(valid_date(idea["created"]) and valid_date(idea["updated"]), f"{prefix}: invalid dates")
        if dates_ok:
            check(idea["updated"] >= idea["created"], f"{prefix}: updated before created")
        path = ROOT / expected_path
        if not check(path.is_file(), f"{prefix}: Markdown file missing"):
            continue
        text = path.read_text(encoding="utf-8")
        check(text.splitlines()[:1] == ["# " + str(idea["title"])], f"{prefix}: title does not match Markdown")
        check(not re.search(r"\banalisis\b", str(idea["title"]), re.IGNORECASE), f"{prefix}: title must not use the word 'Analisis'")
        for label, key in (("ID", "id"), ("Bidang utama", "primary_field"), ("Tingkat kesulitan", "difficulty"), ("Status", "status"), ("Data", "data"), ("Dibuat", "created"), ("Diperbarui", "updated")):
            check(f"| {label} | {idea[key]} |" in text, f"{prefix}: Markdown metadata mismatch: {label}")
        lines = text.splitlines()
        public = text.split("\n## Riwayat Revisi", 1)[0]
        body = "\n".join(l for l in public.splitlines()[1:] if not l.startswith("|"))   # tanpa judul dan tabel metadata
        bad = sorted(set(math_problems(body)))
        if bad:
            errors.append(f"{prefix}: math outside LaTeX in Markdown: {bad[:8]}")
        for found in sorted({m.group(0).lower() for m in STUDENT_NARRATION.finditer(public)}):
            errors.append(f"{prefix}: describe the research, not what students do: '{found}'")
        for found in sorted({m.group(0).lower() for m in META_PHRASES.finditer(public)}):
            errors.append(f"{prefix}: process/meta phrase in public text: '{found}'")
        for key in TEXT_FIELDS + ("contribution",):
            if isinstance(idea.get(key), str) and math_problems(idea[key]):
                errors.append(f"{prefix}: math outside LaTeX in catalog field {key}: {sorted(set(math_problems(idea[key])))[:6]}")
            if isinstance(idea.get(key), str) and META_PHRASES.search(idea[key]):
                errors.append(f"{prefix}: process/meta phrase in catalog field {key}")
        for heading in (HEADINGS_V2 if v2 else HEADINGS):
            check(f"## {heading}" in lines, f"{prefix}: missing heading: {heading}")
        apps = text.split("## Contoh Penerapan", 1)[-1].split("\n## ", 1)[0] if "## Contoh Penerapan" in lines else ""
        check(len(re.findall(r"(?m)^- (?:\*\*[^*\n]+:\*\*|\*\*[^*\n]+\*\* —|[^*\n:]+:) ", apps)) >= 4, f"{prefix}: Contoh Penerapan needs at least 4 bulleted applications")
        usulan = text.split("## Usulan Rumusan Masalah", 1)[-1].split("\n## ", 1)[0] if "## Usulan Rumusan Masalah" in lines else ""
        check(len(re.findall(r"(?m)^\d+\. ", usulan)) >= 5, f"{prefix}: Usulan Rumusan Masalah needs at least 5 numbered questions")
        removed = [h for h in ("Rumusan Masalah", "Prasyarat", "Luaran Minimum", "Kelayakan untuk S1", "Bacaan Awal") if f"## {h}" in lines]
        check(not removed, f"{prefix}: sections no longer used: {removed}")
        if "## Referensi" in lines:
            refsec = text.split("\n## Referensi", 1)[-1].split("\n## ", 1)[0]
            check(re.search(r"(?m)^- .*\[[^\]]+\]\(https://[^)\s]+\)", refsec) is not None, f"{prefix}: Referensi needs bulleted Markdown links with https URLs")
            if "## Riwayat Revisi" in lines:
                check(lines.index("## Referensi") < lines.index("## Riwayat Revisi"), f"{prefix}: Referensi must come before Riwayat Revisi")
        if v2:
            glance = text.split("## Sekilas", 1)[-1].split("\n## ", 1)[0]
            for label in GLANCE_LABELS:
                check(label in glance, f"{prefix}: Sekilas must contain {label}")
        for marker in PLACEHOLDERS:
            check(marker not in text, f"{prefix}: unfilled template placeholder: {marker}")
    for idea in catalog["ideas"]:
        if isinstance(idea, dict) and isinstance(idea.get("related"), list):
            for other in idea["related"]:
                check(other in ids, f"{idea.get('id')}: related ID not in catalog: {other}")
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
