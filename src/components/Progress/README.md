# Progress

Show task completion, not an editable value (Slider). Radix Progress uses `value` relative to `max`. Omit `value` for indeterminate work; zero means a known starting point. Name the task even when showing a percentage.

```tsx
<Progress aria-label="Upload" value={3} max={5} />
```
