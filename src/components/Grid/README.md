# Grid

Lay out independent blocks, not tabular data (Table). CSS Grid uses `columns` for tracks and `span` on GridItem. `lines` forces a gapless mesh so borders meet.

```tsx
<Grid columns={2} lines>
  <GridItem>Draft</GridItem>
  <GridItem>Published</GridItem>
</Grid>
```

For responsive equal tracks, use `<Grid columns={{ base: 1, md: 2, lg: 3 }}>`.
`base` is required. `md` starts at 48rem viewport width and `lg` at 64rem.
Each accepts 1–6; omitted breakpoints keep the previous count. Keep item spans
within the smallest count to avoid implicit tracks. Responsive columns use CSS
and data attributes, not inline styles. Numeric counts, raw CSS templates and
explicit item spans still use inline styles.
