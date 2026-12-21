"""Pemeriksa sederhana: ekspresi matematika harus ditulis sebagai LaTeX ($...$ atau $$...$$).

Menandai, di luar blok matematika dan kode, simbol matematika Unicode (², ≥, α, ×, −, √, ...),
penulisan indeks/pangkat gaya teks (Z_pq, p^2), dan variabel satu huruf yang berdiri sendiri
di antara kata (misalnya "untuk n kecil"). Variabel satu huruf hanya diperiksa bila teks itu
sudah memakai LaTeX di tempat lain atau memuat pola rumus lain, agar huruf biasa tidak keliru ditandai.
"""
import re

UNICODE_MATH = "²³⁴⁵⁶⁷⁸⁹⁰¹₀₁₂₃₄₅₆₇₈₉αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΠΣΦΨΩ≥≤≠≈∈∉∪∩⊆⊂⊇⊃→←↔×÷·√−∞∑∏∫∂∀∃⟨⟩∘⊕"
PATTERNS = [
    re.compile("[" + UNICODE_MATH + "]"),
    re.compile(r"(?<![\w\\])[A-Za-z]{1,3}_[A-Za-z0-9(]"),     # Z_pq, x_i, Z_(p
    re.compile(r"(?<![\\\w])[A-Za-z0-9)]\^[A-Za-z0-9(]"),       # p^2, a^(2n)
    re.compile(r"\b[A-Z][A-Za-z]{0,3}\([a-z](?:[,\s]*[a-z0-9])*\)"),  # GP(n,1), Ly(m,2), AG(x)
]
SINGLE = re.compile(r"(?<![\w$\\/@.-])[a-zA-Z](?![\w$/@'.-])")
ALLOWED_SINGLE = {"a", "A", "di", "e"}  # tidak dipakai; huruf tunggal dinilai lewat konteks di bawah

def strip(text: str) -> str:
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    text = re.sub(r"\$\$.*?\$\$", " ", text, flags=re.S)
    text = re.sub(r"\$[^$\n]*\$", " ", text)
    text = re.sub(r"`[^`]*`", " ", text)
    text = re.sub(r"\]\([^)]*\)", "]", text)                 # tujuan tautan Markdown
    text = re.sub(r"https?://\S+", " ", text)
    return text

def problems(text: str):
    """Kembalikan daftar potongan teks yang tampak seperti rumus tanpa LaTeX."""
    if not isinstance(text, str) or not text:
        return []
    plain = strip(text)
    found = [m.group(0) for p in PATTERNS for m in p.finditer(plain)]
    uses_math = "$" in text or bool(found)
    if uses_math:
        for m in SINGLE.finditer(plain):
            ch = m.group(0)
            before = plain[max(0, m.start() - 12):m.start()].lower()
            if ch in "aA" and not re.search(r"(titik|unsur|variabel|simbol|nilai|untuk|dan|,)\s*$", before):
                continue                                       # kata sandang/huruf biasa
            found.append(ch)
    return found
