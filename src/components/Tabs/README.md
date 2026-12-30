# Tabs

`Tabs` provides accessible, keyboard-navigable content panels.

```tsx
<Tabs items={[{ value: "details", label: "Details", content: <Details /> }]} />
```

Tabs support horizontal and vertical orientations, controlled or uncontrolled
selection, disabled tabs, and Home/End/arrow-key navigation.

## Variants

- `underline` (default) — classic tab row with an active underline.
- `pills` uses a segmented track with a raised selection. Both variants slide the indicator when the selection changes and respect reduced motion.

## Behavior flags

- `activationMode="manual"` — arrows/Home/End only move focus; Enter/Space
  selects.
- `keepMounted` — inactive panels stay mounted (hidden) so their state
  (e.g. form inputs) survives tab switches.