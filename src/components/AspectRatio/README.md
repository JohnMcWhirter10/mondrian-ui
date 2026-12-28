# AspectRatio

Reserve space for media, not a fixed-height layout. Radix Aspect Ratio derives height from the parent width; `ratio` is width divided by height. Give the parent a width.

```tsx
<AspectRatio ratio={16 / 9}>
  <img src="/cover.jpg" alt="Exhibition cover" width="100%" height="100%" />
</AspectRatio>
```
