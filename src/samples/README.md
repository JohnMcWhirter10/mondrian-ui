# Sample coverage

At [728d24d](https://github.com/JohnMcWhirter10/mondrian-ui/commit/728d24d99ccd17c2843b1639c3d79992e7a51ca3), [Examples → Samples](./samples.stories.tsx) uses **10 of 63** [component families](../components/index.ts). Count families used directly in sample JSX, including conditional states. Compound parts count with their parent and all icons count as one family. Imports alone and standalone component stories do not count.

- [Login](./Login.tsx) and [Contact Form](./ContactForm.tsx) both use Alert, Box, Button, Card, Form, Input and Label.
- Contact Form also uses Checkbox, Select and Textarea.

## Assigned work

These are assignments for the **53 remaining families**, not evidence of implementation. Each family has one primary example; other samples may reuse it.

| Sample | Families to demonstrate |
| --- | --- |
| [#202 Blog](https://github.com/JohnMcWhirter10/mondrian-ui/issues/202) | Avatar, Breadcrumb, Link |
| [#203 Authentication](https://github.com/JohnMcWhirter10/mondrian-ui/issues/203) | Dialog, Field, PasswordInput, Toast |
| [#204 Marketing](https://github.com/JohnMcWhirter10/mondrian-ui/issues/204) | Accordion, AppShell, AspectRatio, Badge, Collapsible, Drawer, Grid, HoverCard, NavigationMenu, Separator, Sidebar, SkipLink, Timeline, Typography |
| [#205 Editor](https://github.com/JohnMcWhirter10/mondrian-ui/issues/205) | ActionRow, AlertDialog, ButtonGroup, ColorPicker, ContextMenu, DarkModeToggle, DropdownMenu, Kbd, Menubar, Popover, Resizable, Slider, Tabs, ToggleButton, Toolbar, Tooltip, VisuallyHidden, icons |
| [#208 Contact scheduling inquiry](https://github.com/JohnMcWhirter10/mondrian-ui/issues/208) | Combobox, DateField, InputGroup, Radio, TimeField, Toggle |
| [#209 Editor asset panel and export states](https://github.com/JohnMcWhirter10/mondrian-ui/issues/209) (after #205) | Empty, Loader, Skeleton, Progress, Pagination, Table, ScrollArea |
| [#210 Authentication verification](https://github.com/JohnMcWhirter10/mondrian-ui/issues/210) (after #203) | InputOTP |

After each merge, check the sample on `main` in Storybook. Exercise the state that reveals each family (for example, submit the reset form to show Toast). Record the verified story and state in the linked issue; leave any unverified families outstanding.
