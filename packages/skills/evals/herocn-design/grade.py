"""Grade one iteration of herocn-design eval runs.

Usage: python grade.py <workspace>/iteration-N

Writes grading.json into every <eval-dir>/<config>/run-*/ folder.
"""

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from check_variants import analyze  # noqa: E402


def sel(report, tag, container="any", cvariant="any"):
    return [
        r
        for r in report
        if r["tag"] == tag
        and (container == "any" or r["container"] == container)
        and (cvariant == "any" or r["container_variant"] == cvariant)
    ]


def check(items, want, min_count=1):
    """want: 'secondary' or 'default'. Returns (passed, evidence)."""
    if len(items) < min_count:
        return False, f"expected at least {min_count} matching control(s), found {len(items)}"
    bad = [r for r in items if (r["variant"] == "secondary") != (want == "secondary")]
    desc = ", ".join(f"line {r['line']}: variant={r['variant']!r}" for r in items)
    return (not bad), desc


def no_variant(items):
    bad = [r for r in items if r["variant"] is not None]
    if not items:
        return True, "none present"
    return (not bad), ", ".join(f"line {r['line']}: variant={r['variant']!r}" for r in items)


def all_ok(report):
    bad = [r for r in report if not r["ok"]]
    return (not bad), (
        "all controls match"
        if not bad
        else "; ".join(f"{r['tag']} line {r['line']} in {r['container']}({r['container_variant']}) has {r['variant']!r}, expected {r['expected']}" for r in bad)
    )


def absent(items):
    if not items:
        return True, "none found"
    return False, ", ".join(f"{r['tag']} line {r['line']}" for r in items)


def menu_input(rep):
    items = sel(rep, "DropdownMenuInput")
    if not items:
        return False, "no DropdownMenuInput found"
    return all(r["ok"] for r in items), ", ".join(f"line {r['line']} in {r['container']}, variant={r['variant']!r}" for r in items)


def review_sections(run_dir):
    md = (run_dir / "outputs" / "review.md") if run_dir else None
    if not md or not md.exists():
        return False, "review.md missing"
    text = md.read_text().lower()
    has_rule = "rule" in text or "violation" in text
    has_other = "improvement" in text or "other design" in text
    return has_rule and has_other, f"rule section: {has_rule}, other-improvements section: {has_other}"


run_dir_ctx = {"dir": None}

ASSERTIONS = {
    "settings-card": lambda rep, src: [
        ("Every Input in the card has variant=\"secondary\"", *check(sel(rep, "Input"), "secondary", 2)),
        ("Select has variant=\"secondary\" on the Select root", *check(sel(rep, "Select"), "secondary")),
        ("SelectTrigger has no variant prop", *no_variant(sel(rep, "SelectTrigger"))),
        ("Textarea has variant=\"secondary\"", *check(sel(rep, "Textarea"), "secondary")),
        ("Checkbox has variant=\"secondary\"", *check(sel(rep, "Checkbox"), "secondary")),
    ],
    "dialog-from-card": lambda rep, src: [
        ("Every Input inside DialogContent has variant=\"secondary\"", *check(sel(rep, "Input", "DialogContent"), "secondary", 2)),
        ("RadioGroup inside DialogContent has variant=\"secondary\"", *check(sel(rep, "RadioGroup", "DialogContent"), "secondary")),
        ("RadioGroupItem elements have no variant prop", *no_variant(sel(rep, "RadioGroupItem"))),
        ("Every form control matches the nearest-container rule", *all_ok(rep)),
    ],
    "mixed-containers": lambda rep, src: [
        ("Select inside Accordion variant=\"surface\" has variant=\"secondary\"", *check(sel(rep, "Select", "Accordion", "surface"), "secondary")),
        ("InputGroup inside Surface variant=\"secondary\" keeps the default variant", *check(sel(rep, "InputGroup", "Surface", "secondary"), "default")),
        ("Dropdown search box is a DropdownMenuInput without a variant prop", *menu_input(rep)),
        ("No plain Input inside DropdownMenuContent", *absent(sel(rep, "Input", "DropdownMenuContent"))),
        ("DropdownMenuFilterProvider wraps the menu", "DropdownMenuFilterProvider" in src, "found" if "DropdownMenuFilterProvider" in src else "missing"),
        ("Newsletter Input on the page (no container) keeps the default variant", *check(sel(rep, "Input", None), "default")),
    ],
    "context-menu-rename": lambda rep, src: [
        ("No form control inside ContextMenuContent", *absent([r for r in rep if r["container"] == "ContextMenuContent"])),
        (
            "Rename input lives in a Dialog or Popover",
            bool(sel(rep, "Input", "DialogContent") or sel(rep, "Input", "PopoverContent")),
            ", ".join(f"Input line {r['line']} in {r['container']}" for r in sel(rep, "Input")) or "no Input found",
        ),
        ("Every form control matches the nearest-container rule", *all_ok(rep)),
    ],
    "review-account-page": lambda rep, src: [
        ("Input in the default Profile card has variant=\"secondary\"", *check(sel(rep, "Input", "Card", None), "secondary")),
        ("Textarea in the default Profile card has variant=\"secondary\"", *check(sel(rep, "Textarea", "Card", None), "secondary")),
        ("Checkbox in the default Profile card has variant=\"secondary\"", *check(sel(rep, "Checkbox", "Card", None), "secondary")),
        ("Every form control in the fixed file matches the nearest-container rule", *all_ok(rep)),
        ("review.md separates rule violations from other design improvements", *review_sections(run_dir_ctx["dir"])),
    ],
}


def main(iteration):
    for eval_dir in sorted(Path(iteration).glob("eval-*")):
        name = eval_dir.name.removeprefix("eval-")
        for run_dir in sorted(eval_dir.glob("*/run-*")):
            run_dir_ctx["dir"] = run_dir
            tsx = sorted((run_dir / "outputs").glob("*.tsx"))
            if not tsx:
                results = [("Output .tsx file exists", False, "no .tsx in outputs/")]
                report = []
            else:
                src = tsx[0].read_text()
                report = analyze(src)
                results = ASSERTIONS[name](report, src)
            exp = [{"text": t, "passed": bool(p), "evidence": e} for t, p, e in results]
            passed = sum(e["passed"] for e in exp)
            grading = {
                "expectations": exp,
                "summary": {"passed": passed, "failed": len(exp) - passed, "total": len(exp), "pass_rate": round(passed / len(exp), 2)},
                "control_report": report,
            }
            (run_dir / "grading.json").write_text(json.dumps(grading, indent=2))
            print(f"{eval_dir.name}/{run_dir.parent.name}: {passed}/{len(exp)}")


if __name__ == "__main__":
    main(sys.argv[1])
