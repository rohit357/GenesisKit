# Dialog

`Dialog` is an animated modal surface with accessible title/description
wiring, Escape handling, focus trap, body scroll lock, and a footer slot.

```tsx
<Dialog open={open} title="Delete project" onClose={() => setOpen(false)}>
  This action cannot be undone.
</Dialog>
```

Set `closeOnOverlayClick={false}` when the dialog must only close through an
explicit action.

Sizes: `sm` (24rem), `md` (32rem, default), `lg` (42rem). Use the size that
matches the content; small for confirmations, large for detailed content.
The portal defaults to `document.body`. To inherit a local theme, pass a DOM
element inside the themed area as `container`. Use a target outside transformed
or clipped parents so the backdrop can cover the viewport.

```tsx
const [target, setTarget] = useState<HTMLDivElement | null>(null);

return (
  <section className="gk-theme-midnight">
    <div ref={setTarget} />
    <Dialog container={target} open={open} onClose={close} title="Settings">
      Preferences
    </Dialog>
  </section>
);
```
