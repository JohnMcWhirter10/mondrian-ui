# Breadcrumb

Show the current page in a hierarchy, not a sequence of steps. This navigation landmark uses list items. Put `href` on ancestor links and use `BreadcrumbPage` rather than linking the current page to itself.

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Orders</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```
