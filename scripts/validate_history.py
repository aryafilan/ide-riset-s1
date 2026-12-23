"""Check research history and links to the S1 idea catalog."""
from datetime import date
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlparse
sys.path.insert(0, str(Path(__file__).resolve().parent))
from math_check import problems as math_problems
STUDENT_NARRATION = re.compile(r"\bmahasiswa\s+(?:dapat|diharapkan|memilih|cukup|perlu|harus|akan|tidak hanya|bisa|boleh|sebaiknya|wajib|mampu|diminta|mempelajari|mencari|membandingkan|menghitung|menyusun|mengerjakan)\b|\bdiharapkan\s+mahasiswa\b", re.IGNORECASE)

ROOT = Path(__file__).resolve().parents[1]
FIELDS = {"graf", "kombinatorika", "optimasi", "fuzzy"}
ORIGINS = {"agent", "pemilik", "abstrak"}
RECORD_KEYS = {"id", "title", "author", "year", "primary_field", "fields", "summary", "object", "method", "result", "tags", "sources", "source_group", "extensions", "updated"}
EXT_KEYS = {"id", "title", "proposal", "importance", "minimum_output", "origin", "status", "idea_id", "created", "updated"}
OPTIONAL_EXT = {"closed_reason", "result_record_id", "references"}
errors = []
def check(test, message):
    if not test:
        errors.append(message)
    return bool(test)
def valid_text(value):
    return isinstance(value, str) and bool(value.strip())
def valid_date(value):
    try:
        return isinstance(value, str) and date.fromisoformat(value).isoformat() == value
    except ValueError:
        return False
def source_eprint(url):
    if not isinstance(url, str):
        return None
    u = urlparse(url)
    m = re.fullmatch(r"/(?:id/eprint/)?([0-9]+)/?", u.path)
    return m.group(1) if u.scheme == "https" and u.netloc == "etheses.uin-malang.ac.id" and m and not u.query and not u.fragment else None
def key(text):
    return re.sub(r"[^\w]+", "", text.casefold())
def main():
    try:
        archive = json.loads((ROOT/"history/catalog.json").read_text(encoding="utf-8"))
        ideas = json.loads((ROOT/"catalog.json").read_text(encoding="utf-8"))
        exclusions = json.loads((ROOT/"history/excluded.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        print(f"Cannot read catalog: {exc}", file=sys.stderr)
        return 1
    if not isinstance(archive, dict) or archive.get("schema_version") != 1 or not isinstance(archive.get("records"), list):
        print("History requires schema_version 1 and records array.", file=sys.stderr)
        return 1
    if not isinstance(ideas, dict) or not isinstance(ideas.get("ideas"), list):
        print("Idea catalog is invalid.", file=sys.stderr)
        return 1
    excluded = exclusions.get("excluded_eprints") if isinstance(exclusions, dict) and exclusions.get("schema_version") == 1 else None
    if not isinstance(excluded, list) or not all(isinstance(x, str) and re.fullmatch(r"[0-9]+", x) for x in excluded) or len(set(excluded)) != len(excluded):
        print("Exclusions require schema_version 1 and unique numeric eprint strings.", file=sys.stderr)
        return 1
    excluded_eprints = set(excluded)
    idea_ids = {i.get("id") for i in ideas["ideas"] if isinstance(i,dict)}
    record_ids = {r.get("id") for r in archive["records"] if isinstance(r,dict) and isinstance(r.get("id"),str)}
    seen_ids, seen_sources, seen_works, seen_ext = set(),set(),set(),set()
    developable = 0
    for i,r in enumerate(archive["records"],1):
        prefix=f"record {i}"
        if not check(isinstance(r,dict) and set(r)==RECORD_KEYS,f"{prefix}: invalid keys"):
            continue
        ident=r["id"]
        if not check(isinstance(ident,str) and re.fullmatch(r"RB-[0-9]+",ident),f"{prefix}: invalid ID"):
            continue
        prefix=ident
        check(ident[3:] not in excluded_eprints,f"{prefix}: excluded by owner from supervision history")
        check(ident not in seen_ids,f"{prefix}: duplicate ID")
        seen_ids.add(ident)
        for k in ("title","author","summary","object","method","result"):
            check(valid_text(r[k]),f"{prefix}: empty/invalid {k}")
        check(isinstance(r["tags"],list) and all(valid_text(t) for t in r["tags"]) and len(set(r["tags"]))==len(r["tags"]),f"{prefix}: invalid tags")
        check(type(r["year"]) is int and 1900<=r["year"]<=2100,f"{prefix}: invalid year")
        if valid_text(r["title"]) and valid_text(r["author"]) and type(r["year"]) is int:
            work=(key(r["title"]),key(r["author"]),r["year"])
            check(work not in seen_works,f"{prefix}: duplicate title/author/year")
            seen_works.add(work)
        check(r["source_group"] in {"utama","varian-nama","tambahan"},f"{prefix}: invalid source group")
        check(valid_date(r["updated"]),f"{prefix}: invalid updated date")
        fs=r["fields"]
        if check(isinstance(fs,list) and bool(fs) and all(isinstance(f,str) for f in fs),f"{prefix}: invalid fields"):
            check(set(fs)<=FIELDS and len(set(fs))==len(fs) and fs[0]==r["primary_field"],f"{prefix}: fields mismatch")
        sources=r["sources"]
        if check(isinstance(sources,list) and bool(sources),f"{prefix}: no sources"):
            eprints=[source_eprint(u) for u in sources]
            check(all(eprints),f"{prefix}: invalid source URL")
            check(ident[3:] in eprints,f"{prefix}: ID must correspond to a source")
            for eprint in eprints:
                if eprint:
                    check(eprint not in excluded_eprints,f"{prefix}: excluded source eprint {eprint}")
                    check(eprint not in seen_sources,f"{prefix}: duplicate source eprint {eprint}")
                    seen_sources.add(eprint)
        if not check(isinstance(r["extensions"],list),f"{prefix}: extensions not an array"):
            continue
        if any(isinstance(e,dict) and e.get("status")=="open" for e in r["extensions"]):
            developable+=1
        for k in ("title","summary","object","method","result"):
            bad=sorted(set(math_problems(r.get(k,""))))
            check(not bad,f"{prefix}: math outside LaTeX in {k}: {bad[:6]}")
        for e in r["extensions"]:
            if not check(isinstance(e,dict) and EXT_KEYS<=set(e)<=EXT_KEYS|OPTIONAL_EXT,f"{prefix}: extension keys invalid"):
                continue
            eid=e["id"]
            if not check(isinstance(eid,str) and re.fullmatch(re.escape(ident)+r"-P[0-9]{2,}",eid) and int(eid.rsplit("P",1)[1])>=1,f"{prefix}: bad extension id"):
                continue
            check(eid not in seen_ext,f"{eid}: duplicate extension id");seen_ext.add(eid)
            check(all(valid_text(e[k]) for k in ("title","proposal","importance","minimum_output")),f"{eid}: missing description")
            check(not re.search(r"\banalisis\b",str(e["title"]),re.IGNORECASE),f"{eid}: extension title must not use the word 'Analisis'")
            for k in ("title","proposal","importance","minimum_output"):
                check(not STUDENT_NARRATION.search(str(e.get(k,""))),f"{eid}: describe the research, not what students do ({k})")
                bad=sorted(set(math_problems(e.get(k,""))))
                check(not bad,f"{eid}: math outside LaTeX in {k}: {bad[:6]}")
            if "references" in e:
                refs=e["references"]
                if check(isinstance(refs,list) and refs,f"{eid}: references must be a non-empty array"):
                    for ref in refs:
                        if not check(isinstance(ref,dict) and set(ref)=={"title","url"} and valid_text(ref.get("title")),f"{eid}: reference needs title and url"):
                            continue
                        u=urlparse(ref["url"]) if isinstance(ref["url"],str) else None
                        check(u is not None and u.scheme=="https" and bool(u.netloc),f"{eid}: reference url must be https")
                        bad=sorted(set(math_problems(ref["title"])))
                        check(not bad,f"{eid}: math outside LaTeX in reference title: {bad[:6]}")
                    check(len({r.get("url") for r in refs if isinstance(r,dict)})==len(refs),f"{eid}: duplicate reference url")
            check(e["origin"] in ORIGINS,f"{eid}: origin invalid")
            check(e["status"] in {"open","closed"},f"{eid}: invalid status")
            if e["status"]=="closed":
                check(valid_text(e.get("closed_reason")),f"{eid}: missing closed_reason")
            check(e["idea_id"] is None or (isinstance(e["idea_id"],str) and e["idea_id"] in idea_ids),f"{eid}: unknown idea_id")
            if "result_record_id" in e:
                check(isinstance(e["result_record_id"],str) and e["result_record_id"] in record_ids and e["result_record_id"]!=ident,f"{eid}: invalid result_record_id")
            ok=check(valid_date(e["created"]) and valid_date(e["updated"]),f"{eid}: invalid date")
            if ok:
                check(e["created"]<=e["updated"],f"{eid}: updated before created")
                if valid_date(r["updated"]):
                    check(e["updated"]<=r["updated"],f"{eid}: record updated before extension")
    if errors:
        print("\n".join("ERROR: "+e for e in errors),file=sys.stderr)
        return 1
    print(f"History valid: {len(archive['records'])} records; {developable} developable, {len(archive['records'])-developable} completed.")
    return 0
if __name__=="__main__":
    raise SystemExit(main())
