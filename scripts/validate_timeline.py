"""Pemeriksaan riwayat.json: catatan perjalanan setiap kartu (tab Riwayat di situs).

Aturan pengisiannya ada di AGENTS.md bagian 11. Selain bentuk data, skrip ini membandingkan
berkas dengan versi pada commit terakhir: catatan lama tidak boleh diubah, dihapus, atau disisipi.
"""
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

from math_check import problems

ROOT = Path(__file__).resolve().parents[1]
KINDS = {"buka", "arah", "dalami", "koreksi", "literatur", "uraian", "keputusan"}
LABELS = {"Asal", "Masalah", "Arah", "Pengalihan", "Definisi", "Cara", "Temuan", "Kontribusi", "Eksplorasi", "Pendahulu", "Batasan",
          "Tidak berhasil", "Penyebab", "Koreksi", "Uji", "Dugaan", "Sumber", "Keputusan", "Berikutnya"}
FORBIDDEN = re.compile(r"\b(agent|(?:agen|oleh|dengan bantuan) AI|ChatGPT|GPT|Claude|Gemini|NIM)\b")
errors = []


def check(ok, message):
    if not ok:
        errors.append(message)
    return bool(ok)


def text(value, limit, where):
    if not check(isinstance(value, str) and value.strip() == value and value, f"{where}: teks kosong atau berspasi di tepi"):
        return
    check(len(value) <= limit, f"{where}: {len(value)} karakter, paling banyak {limit}")
    bad = problems(value)
    check(not bad, f"{where}: matematika di luar LaTeX: {bad[:6]}")
    check(value.replace("\\$", "").count("$") % 2 == 0, f"{where}: tanda $ tidak berpasangan")
    plain = re.sub(r"\]\([^)]*\)", "]", value)
    check(not FORBIDDEN.search(plain), f"{where}: memuat sebutan yang tidak boleh tampil di situs")
    check("kontraeksempel" not in value.lower(), f"{where}: gunakan 'contoh penyangkal'")


def previous():
    """riwayat.json pada commit terakhir, atau None bila belum ada atau Git tidak tersedia."""
    try:
        out = subprocess.run(["git", "-C", str(ROOT), "show", "HEAD:riwayat.json"], capture_output=True, check=True).stdout
        return json.loads(out.decode("utf-8"))
    except (OSError, subprocess.CalledProcessError, ValueError):
        return None


def main():
    try:
        data = json.loads((ROOT / "riwayat.json").read_text(encoding="utf-8"))
        ideas = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))["ideas"]
        records = json.loads((ROOT / "history/catalog.json").read_text(encoding="utf-8"))["records"]
    except (OSError, ValueError, KeyError) as exc:
        print(f"Tidak dapat membaca data: {exc}", file=sys.stderr)
        return 1
    if set(data) != {"schema_version", "cards", "entries"} or data["schema_version"] != 1:
        print("riwayat.json memerlukan schema_version 1, cards, dan entries.", file=sys.stderr)
        return 1
    known = {x["id"] for x in ideas} | {x["id"] for x in records}
    cards = set()
    for c in data["cards"]:
        if not check(set(c) == {"id", "problem", "limits", "open"}, f"kartu {c.get('id')}: kunci salah"):
            continue
        p = f"kartu {c['id']}"
        check(c["id"] in known, f"{p}: tidak ada di katalog")
        check(c["id"] not in cards, f"{p}: tercatat dua kali")
        cards.add(c["id"])
        if c["problem"] is not None:
            text(c["problem"], 420, f"{p}, problem")
        for key in ("limits", "open"):
            if check(isinstance(c[key], list), f"{p}: {key} harus berupa daftar"):
                for x in c[key]:
                    text(x, 700, f"{p}, {key}")
    last = ""
    for n, e in enumerate(data["entries"], 1):
        if not check(set(e) == {"at", "card", "kind", "title", "text", "points"}, f"catatan {n}: kunci salah"):
            continue
        p = f"catatan {n} ({e['card']}, {e['at']})"
        try:
            datetime.strptime(e["at"], "%Y-%m-%dT%H:%M")
        except (TypeError, ValueError):
            check(False, f"{p}: waktu harus berbentuk YYYY-MM-DDTHH:MM")
            continue
        check(e["at"] >= last, f"{p}: tidak berurutan menurut waktu")
        last = e["at"]
        check(e["card"] in cards, f"{p}: kartunya belum terdaftar pada cards")
        check(e["kind"] in KINDS, f"{p}: jenis tidak dikenal: {e['kind']}")
        text(e["title"], 100, f"{p}, title")
        text(e["text"], 420, f"{p}, text")
        for x in e["points"]:
            if check(set(x) == {"label", "text"} and x["label"] in LABELS, f"{p}: butir salah: {x}"):
                text(x["text"], 420, f"{p}, {x['label']}")
    old = previous()
    if old:
        kept = [e for e in old["entries"] if e["card"] in known]   # kartu yang dihapus pemilik boleh hilang bersama catatannya
        check(data["entries"][:len(kept)] == kept, "catatan lama berubah, terhapus, atau disisipi; tambahkan catatan baru di akhir entries")
    if errors:
        print("\n".join("ERROR: " + e for e in errors), file=sys.stderr)
        return 1
    print(f"Riwayat valid: {len(data['entries'])} catatan pada {len({e['card'] for e in data['entries']})} kartu.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
