# Typography

Use Heading for document structure and Text for prose, not input labels. Both render native elements. Heading `level` picks the scale and default tag; `as` overrides the tag. Preserve the heading hierarchy.

Use `size="display"` or `size="section"` for fluid headings independent of level.
They scale with an ancestor that sets `container-type: inline-size`, otherwise
with the viewport. `rule={false}` removes the bar and its spacing. `index="01"`
is decorative; put meaningful numbers in the heading text instead. Text accepts
`variant="eyebrow"` for short labels or `variant="muted"` for secondary copy.

```tsx
<>
  <Heading level={2}>Orders</Heading>
  <Text size="small">Newest first</Text>
</>
```
