# Combobox

Filter a list of choices; use Input for free text. Input keeps focus while Radix Popover positions the listbox. Supply a unique `id` and distinct option values. Typing filters; `onValueChange` reports a committed choice.

```tsx
<Combobox
  id="city"
  aria-label="City"
  options={[{ value: 'ams', label: 'Amsterdam' }]}
/>
```
