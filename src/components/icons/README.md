# icons

Use small SVG marks to reinforce an action, not as unlabeled controls. `iconA11y.tsx` hides decorative icons by default. Name the button, or give a standalone meaningful icon a `title`. Use `size` for both dimensions.

```tsx
<Button aria-label="Add item">
  <Plus size={16} />
</Button>
```
