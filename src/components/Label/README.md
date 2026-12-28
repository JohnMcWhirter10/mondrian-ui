# Label

Name a form control, not a section (Heading). This Radix label needs `htmlFor` matching the control’s unique `id`. Keep it separate from the input; a placeholder is not a label.

```tsx
<>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</>
```
