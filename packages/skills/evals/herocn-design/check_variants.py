"""Check herocn-design Rule 1 in a .tsx file.

For each form control, find its nearest container in the JSX tree and compare
the control's `variant` with what the rule expects.

Usage: python check_variants.py <file.tsx>   (prints a JSON report)

Limits: it reads one file's JSX as written, so a control rendered through a
separate component defined elsewhere is attributed to the nearest container
in the function where it's written.
"""

import json
import re
import sys

CONTROLS = {
    "Input", "Textarea", "InputGroup", "InputOTP", "NativeSelect", "Select",
    "Combobox", "Checkbox", "RadioGroup", "QuestionnaireChoice",
    "QuestionnaireInput",
}
# Subcomponents that should NOT carry the variant themselves.
SUBPARTS = {"SelectTrigger", "InputGroupInput", "RadioGroupItem", "ComboboxInput"}

VARIANT_CONTAINERS = {"Card", "Surface"}  # secondary only when default variant
ACCORDION = {"Accordion"}  # secondary only when variant="surface"
OVERLAYS = {
    "PopoverContent", "DialogContent", "AlertDialogContent", "SheetContent",
    "DrawerContent", "HoverCardContent",
}
MENUS = {
    "DropdownMenuContent", "DropdownMenuSubContent", "ContextMenuContent",
    "ContextMenuSubContent", "MenubarContent", "MenubarSubContent",
}
NON_CONTAINERS = {"Sidebar", "TableHead"}
ALWAYS_SECONDARY = {"ButtonGroup", "ChoiceCard"}  # ChoiceCard = FieldLabel > Field
TABLE_CELLS = {"TableCell"}  # secondary when the enclosing Table is primary
POPUP_SEARCH = {"ComboboxContent"}  # ComboboxInput here carries the variant
CONTAINERS = (
    VARIANT_CONTAINERS | ACCORDION | OVERLAYS | NON_CONTAINERS | MENUS
    | ALWAYS_SECONDARY | TABLE_CELLS | POPUP_SEARCH
)
# Built-in menu input: styled secondary already, so no variant prop.
MENU_INPUTS = {"DropdownMenuInput"}
# Tracked for structure only (choice cards and table variants).
STRUCTURE = {"FieldLabel", "Field", "Table"}
TRACKED = CONTAINERS | CONTROLS | SUBPARTS | MENU_INPUTS | STRUCTURE


def scan_tag(src, i):
    """Return (end_index, attrs_text, self_closing) for a tag starting at src[i] == '<'."""
    depth = 0
    quote = None
    j = i + 1
    while j < len(src):
        c = src[j]
        if quote:
            if c == quote and src[j - 1] != "\\":
                quote = None
        elif c in "\"'`":
            quote = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
        elif c == ">" and depth == 0:
            return j, src[i + 1 : j], src[j - 1] == "/"
        j += 1
    return len(src), src[i + 1 :], False


def variant_of(attrs):
    m = re.search(r"\bvariant\s*=\s*(?:\"([^\"]*)\"|'([^']*)'|\{\s*[\"']([^\"']*)[\"']\s*\})", attrs)
    if m:
        return next(g for g in m.groups() if g is not None)
    if re.search(r"\bvariant\s*=\s*\{", attrs):
        return "<expression>"
    return None


def expected_for(container, cvariant):
    if container is None:
        return "default"
    if container in VARIANT_CONTAINERS:
        return "secondary" if cvariant in (None, "default") else "default"
    if container in ACCORDION:
        return "secondary" if cvariant == "surface" else "default"
    if container in OVERLAYS or container in ALWAYS_SECONDARY or container in POPUP_SEARCH:
        return "secondary"
    if container in TABLE_CELLS:
        return "secondary" if cvariant in (None, "primary") else "default"
    if container in MENUS:
        return "not allowed in a menu"
    return "default"


def nearest_container(stack):
    """Walk the open-tag stack from the inside out and return (name, variant)."""
    for k in range(len(stack) - 1, -1, -1):
        name, variant = stack[k][0], stack[k][1]
        if name == "Field" and k > 0 and stack[k - 1][0] == "FieldLabel":
            return "ChoiceCard", None
        if name in TABLE_CELLS:
            table = next((v for n, v, *_ in reversed(stack[:k]) if n == "Table"), None)
            return name, table
        if name in CONTAINERS:
            return name, variant
    return None, None


def judge(entry, container):
    entry["expected"] = expected_for(*container)
    actual = "secondary" if entry["variant"] == "secondary" else "default"
    entry["ok"] = actual == entry["expected"]


def analyze(src):
    stack = []  # [name, variant, report entry or None]
    report = []
    for m in re.finditer(r"<(/?)([A-Z][A-Za-z0-9]*)", src):
        closing, name = m.group(1) == "/", m.group(2)
        if name not in TRACKED:
            continue
        if closing:
            for k in range(len(stack) - 1, -1, -1):
                if stack[k][0] == name:
                    del stack[k:]
                    break
            continue
        end, attrs, self_closing = scan_tag(src, m.start())
        attrs = attrs[len(name) :]
        variant = variant_of(attrs)
        line = src.count("\n", 0, m.start()) + 1
        entry = None
        # A RadioGroup whose items are choice cards sits outside the cards
        # but still takes their variant.
        if name == "Field" and stack and stack[-1][0] == "FieldLabel":
            for item in reversed(stack):
                if item[0] == "RadioGroup" and item[2] is not None:
                    judge(item[2], ("ChoiceCard", None))
                    break
        if name in CONTROLS or name in SUBPARTS or name in MENU_INPUTS:
            container = nearest_container(stack)
            entry = {
                "tag": name,
                "line": line,
                "variant": variant,
                "container": container[0],
                "container_variant": container[1],
            }
            if name in CONTROLS or (name == "ComboboxInput" and container[0] in POPUP_SEARCH):
                judge(entry, container)
            elif name in MENU_INPUTS:
                entry["expected"] = "no variant prop, inside DropdownMenuContent"
                entry["ok"] = variant is None and container[0] in ("DropdownMenuContent", "DropdownMenuSubContent")
            else:
                entry["expected"] = "no variant prop"
                entry["ok"] = variant is None
            report.append(entry)
        if not self_closing and (name in CONTAINERS or name in CONTROLS or name in STRUCTURE):
            stack.append([name, variant, entry])
    return report


if __name__ == "__main__":
    print(json.dumps(analyze(open(sys.argv[1]).read()), indent=2))
