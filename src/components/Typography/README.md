# Typography

Use Heading for document structure and Text for prose, not input labels. Both render native elements. Heading `level` picks the scale and default tag; `as` overrides the tag. Preserve the heading hierarchy.

```tsx
<>
  <Heading level={2}>Orders</Heading>
  <Text size="small">Newest first</Text>
</>
```
