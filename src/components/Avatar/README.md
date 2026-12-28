# Avatar

Identify a person, not a full-size photograph. Radix Avatar displays `AvatarFallback` when the image fails. Give the image meaningful `alt` text and keep initials short at small sizes.

```tsx
<Avatar size="sm">
  <AvatarImage src="/pm.jpg" alt="Piet Mondrian" />
  <AvatarFallback>PM</AvatarFallback>
</Avatar>
```
