---

name: herocn-design
description: Design rules for building UIs with herocn primitives (the shadcn-based component registry with the HeroUI design system). Use whenever you write, edit or review React code that uses herocn components such as Card, Surface, Accordion, Dialog, Sheet, Drawer, Popover, DropdownMenu, ContextMenu, Input, Textarea, Select, Combobox, Checkbox, RadioGroup or InputGroup, especially forms, settings pages, login cards, modals, menus and filters, and design reviews of herocn UI, even if the user doesn't mention design or variants.
---

# herocn design rules

herocn is a shadcn-style component registry that uses the HeroUI design system.
Components are copied into the project (usually `@/components/ui/*`), so the
source is right there to read. These rules cover the composition choices the
component APIs can't enforce on their own. Follow them whenever you build or
review UI with herocn primitives.

Before applying a rule, check the component in the project. If its file
doesn't declare the prop a rule depends on (for example
`variant?: "default" | "secondary"` on `input.tsx`), the project has an older
or non-herocn version, so leave it alone instead of adding props that don't
exist.

---

## Rule 1: Form controls on a raised surface use `variant="secondary"`

### Why

herocn has layered backgrounds. The page is `bg-background`, and raised
surfaces such as a default `Card` sit above it with `bg-surface` or
`bg-popover`. A form control's default style (`bg-input` plus a small
shadow) is built for the page background. On a raised surface it blends in,
and fields become hard to spot. The `secondary` variant switches the control
to `bg-default` with no shadow, which contrasts with the surface.

It's about contrast with what's directly behind the control, so only the
**nearest container** matters.

### How to decide

For each form control, walk up the tree to the nearest container (listed
below). Skip layout wrappers such as `<form>`, `<div>`, `Field` (unless a
`FieldLabel` wraps it, which makes a choice card), `FieldGroup`, `FieldSet`,
`Label`, `CardHeader`, `CardContent`, `CardFooter`, `TabsContent` and
`CollapsibleContent`; they don't paint their own background.

Use `variant="secondary"` when the nearest container is:

| Container                                                                                                    | Condition                                                                                                 |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `Card`                                                                                                       | default variant (no `variant` prop, or `variant="default"`)                                               |
| `Surface`                                                                                                    | default variant                                                                                           |
| `Accordion`                                                                                                  | `variant="surface"`                                                                                       |
| `PopoverContent`, `DialogContent`, `AlertDialogContent`, `SheetContent`, `DrawerContent`, `HoverCardContent` | always                                                                                                    |
| `ComboboxContent`                                                                                            | always (a `ComboboxInput` used as the popup's search box)                                                 |
| `Table`                                                                                                      | default (`"primary"`) variant, for controls in body cells (`TableCell`), such as row-selection checkboxes |
| `ButtonGroup`                                                                                                | always; the control sits beside buttons and should match their filled look                                |
| Choice card: a `FieldLabel` wrapping a `Field`                                                               | always; the label turns into a bordered, selectable card                                                  |

Keep the default variant (don't pass `variant`) when the nearest container is:

- `Card` or `Surface` with `variant="secondary"`, `"tertiary"` or
  `"transparent"`. These are already a different shade or have no background,
  and secondary controls would lose contrast on them.
- `Accordion` without `variant="surface"`
- A table header cell (`TableHead`), or any cell of `Table variant="secondary"`
- `Sidebar`
- The page itself (no container)

Menus are handled separately; see "Inputs in menus" below.

Overlays (`DialogContent`, `PopoverContent`, …) are rendered in a portal, so
they are the nearest container for everything inside them, even when the
JSX sits inside a `Card`.

### Which components and where the prop goes

| Component                                   | Put `variant="secondary"` on                                                                                                       |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Input`                                     | `Input`                                                                                                                            |
| `Textarea`                                  | `Textarea`                                                                                                                         |
| `InputGroup`                                | `InputGroup` (not `InputGroupInput`)                                                                                               |
| `InputOTP`                                  | `InputOTP`                                                                                                                         |
| `NativeSelect`                              | `NativeSelect`                                                                                                                     |
| `Select`                                    | the `Select` root; it passes the variant to `SelectTrigger`                                                                        |
| `Combobox`                                  | the `Combobox` root; when the search box lives inside `ComboboxContent` (a button-triggered popup), put it on that `ComboboxInput` |
| `Checkbox`                                  | each `Checkbox`                                                                                                                    |
| `RadioGroup`                                | `RadioGroup` (not each `RadioGroupItem`)                                                                                           |
| `QuestionnaireChoice`, `QuestionnaireInput` | each one                                                                                                                           |

### Inputs in menus

Menus aren't containers for this rule, because form controls don't belong in
them, with one exception:

- **`DropdownMenu`:** for a search or filter box, use `DropdownMenuInput`, not
  a plain `Input`. It's already styled as secondary, so don't pass `variant`.
  It needs `DropdownMenuFilterProvider` around the `DropdownMenu`, and the
  items it filters go inside `DropdownMenuList` (with `DropdownMenuEmpty` for
  the no-results state).
- **`ContextMenu` and `Menubar`:** don't put inputs in them; herocn has no
  input for these menus. If the user asks for one (an inline rename, a
  search box), use a `DropdownMenu` with `DropdownMenuInput` for filtering,
  or have the menu item open a `Popover` or `Dialog` that holds the input.
  Tell the user why you chose that instead.

```tsx
<DropdownMenuFilterProvider>
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button variant="tertiary" />}>
      Columns
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuInput aria-label="Filter columns" placeholder="Search…" />
      <DropdownMenuEmpty>No columns found.</DropdownMenuEmpty>
      <DropdownMenuList>{/* DropdownMenuCheckboxItem … */}</DropdownMenuList>
    </DropdownMenuContent>
  </DropdownMenu>
</DropdownMenuFilterProvider>;
```

### Not this rule

Don't apply this rule to other components that also accept `"secondary"`,
because it means something else there: `Button`, `Badge`, `Table`,
`Sidebar`, menu items, and `Card`/`Surface` themselves. Controls without a
`variant` prop (`Switch`, `Slider`) are fine as they are.

### Examples

Login card: the nearest container is a default `Card`.

```tsx
<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Login to your account</CardTitle>
  </CardHeader>
  <CardContent>
    <form className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input variant="secondary" id="email" type="email" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input variant="secondary" id="password" type="password" />
      </div>
    </form>
  </CardContent>
</Card>;
```

Edit dialog: the nearest container is `DialogContent`.

```tsx
<DialogContent>
  <DialogHeader>
    <DialogTitle>Edit project</DialogTitle>
  </DialogHeader>
  <Input variant="secondary" placeholder="Name" />
  <Select variant="secondary" items={statuses}>
    <SelectTrigger>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>{/* items */}</SelectContent>
  </Select>
  <Textarea variant="secondary" placeholder="Description" />
</DialogContent>;
```

Nearest container wins:

```tsx
// Card > Surface(secondary) > Input → default: nearest is a non-default Surface
<Card>
  <Surface variant="secondary">
    <Input />
  </Surface>
</Card>

// Card(tertiary) > PopoverContent > Input → secondary: nearest is the popover
<Card variant="tertiary">
  <Popover>
    <PopoverTrigger>Filter</PopoverTrigger>
    <PopoverContent>
      <Input variant="secondary" />
    </PopoverContent>
  </Popover>
</Card>

// Card > DropdownMenuContent > search box → DropdownMenuInput, no variant prop
// Accordion(surface) > AccordionContent > Select → secondary
// A form directly on the page → default
```

---

## Before you finish

For every form control you wrote or reviewed:

1. Find its nearest container.
2. If that container is in the "use secondary" table, the control has
   `variant="secondary"` on the right element.
3. Otherwise, it has no `variant="secondary"`.
4. No plain form controls sit inside a menu. A `DropdownMenu` search box is
   a `DropdownMenuInput`.

## Reviewing herocn UI

When asked to review or improve herocn code, the rules above are the
minimum, not the whole review. Look at the design as a whole, read the
herocn components the code uses (their variants, sizes and sub-components),
and fix what would make the UI clearer:

- **Hierarchy:** is the primary action obvious, and do secondary and
  dismiss actions step back (button variants)? Are destructive actions
  clearly marked and guarded?
- **Structure:** do related fields share a container, and are unrelated or
  risky sections separated? Use herocn's `Field`, `FieldGroup` and
  `FieldSet` for labels, descriptions and errors rather than hand-rolled
  divs.
- **Spacing and layout:** consistent gaps, aligned footers, sensible
  responsive behavior.
- **Copy and states:** clear labels, helpful descriptions, disabled and
  loading states where actions need them.

Structure the review in two parts so the user can tell rules from
judgment calls:

1. **herocn rule violations:** each with the file, the control, its nearest
   container and the fix.
2. **Other design improvements:** what you changed and why.

Then write the fixed code with both applied. Re-check the rules after
restructuring, because moving a control to a different container can
change the variant it needs.
