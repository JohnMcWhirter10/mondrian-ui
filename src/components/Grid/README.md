# Grid

Lay out independent blocks, not tabular data (Table). CSS Grid uses `columns` for tracks and `span` on GridItem. `lines` forces a gapless mesh so borders meet.

```tsx
<Grid columns={2} lines>
  <GridItem>Draft</GridItem>
  <GridItem>Published</GridItem>
</Grid>
```
