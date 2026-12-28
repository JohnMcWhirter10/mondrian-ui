# Checkbox

Use for an independent form choice, not an immediate setting change (Toggle). Radix Checkbox supports `checked` and `onCheckedChange`; use `defaultChecked` for uncontrolled state. Match the external label to a unique `id`.

```tsx
<>
  <Checkbox id="updates" name="updates" />
  <Label htmlFor="updates">Send updates</Label>
</>
```
