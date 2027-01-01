import { useEffect, useId, useRef, useState } from 'react';
import {
  ActionRow,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Kbd,
  Button,
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  DarkModeToggle,
  ColorPicker,
  Resizable,
  ResizablePanel,
  ResizableHandle,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  ButtonGroup,
  ButtonGroupItem,
  Empty,
  EmptyTitle,
  EmptyDescription,
  Loader,
  Progress,
  Skeleton,
  Pagination,
  ScrollArea,
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Label,
  Slider,
  ToggleButton,
  Toolbar,
  ToolbarButton,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  VisuallyHidden,
} from '../components';
import { Dash, Plus } from '../components/icons';

import './Editor.css';

const initial = {
  accent: 'red',
  headline: 'Open studio',
  size: 48,
  bold: true,
  align: 'left' as 'left' | 'center' | 'right',
};
const presets = [
  { headline: 'Open studio', accent: 'red' },
  { headline: 'Night school', accent: 'blue' },
  { headline: 'Print fair', accent: 'yellow' },
  { headline: 'Book club', accent: 'red' },
  { headline: 'Film night', accent: 'blue' },
  { headline: 'Art walk', accent: 'yellow' },
  { headline: 'Life drawing', accent: 'red' },
  { headline: 'Jazz lab', accent: 'blue' },
];
const pageSize = 4;

type EditorProps = { state?: 'loading' | 'empty' | 'exporting' };

function Assets({
  state,
  apply,
}: EditorProps & { apply: (preset: (typeof presets)[number]) => void }) {
  const [page, setPage] = useState(1);
  const previousPage = useRef(page);
  const firstPreset = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (previousPage.current !== page) firstPreset.current?.focus();
    previousPage.current = page;
  }, [page]);

  if (state === 'loading')
    return (
      <div className="mondrian-editor-fields">
        <Loader label="Loading presets" />
        <span aria-hidden="true">Loading presets</span>
        {presets.slice(0, pageSize).map(({ headline }) => (
          <Skeleton key={headline} height="2rem" />
        ))}
      </div>
    );
  if (state === 'empty')
    return (
      <Empty>
        <EmptyTitle>No presets yet</EmptyTitle>
        <EmptyDescription>
          Use Type and Art to design your own poster.
        </EmptyDescription>
      </Empty>
    );
  if (state === 'exporting')
    return (
      <div className="mondrian-editor-fields">
        Exporting poster.pdf
        <Progress aria-label="Exporting poster.pdf" value={65} />
      </div>
    );
  const start = (page - 1) * pageSize;
  return (
    <div className="mondrian-editor-fields">
      <ScrollArea key={page} height="10rem" label="Browse presets">
        <Table theme="neutral" aria-label="Poster presets">
          <TableHeader>
            <TableRow>
              <TableHead>Headline</TableHead>
              <TableHead>Accent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {presets.slice(start, start + pageSize).map((preset, index) => (
              <TableRow key={preset.headline}>
                <TableCell>
                  <Button
                    size="xs"
                    theme="neutral"
                    ref={index === 0 ? firstPreset : undefined}
                    onClick={() => apply(preset)}
                  >
                    <VisuallyHidden>Use</VisuallyHidden>{' '}
                    {preset.headline}
                  </Button>
                </TableCell>
                <TableCell>{preset.accent}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
      <Pagination
        aria-label="Preset pages"
        variant="compact"
        size="sm"
        page={page}
        pageCount={Math.ceil(presets.length / pageSize)}
        onPageChange={setPage}
      />
    </div>
  );
}

const min = 24;
const max = 80;
const step = 4;

function Print({ accent }: { accent: string }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 400 240"
      preserveAspectRatio="none"
      role="img"
      aria-label={`Geometric print, ${accent} accent`}
    >
      <rect width="400" height="240" fill="var(--mondrian-black)" />
      <rect x="3" y="3" width="95" height="150" fill="var(--mondrian-white)" />
      <rect x="3" y="159" width="95" height="78" fill="var(--mondrian-blue)" />
      <rect
        x="104"
        y="3"
        width="230"
        height="202"
        fill={`var(--mondrian-${accent})`}
      />
      <rect
        x="340"
        y="3"
        width="57"
        height="202"
        fill="var(--mondrian-white)"
      />
      <rect
        x="104"
        y="211"
        width="230"
        height="26"
        fill="var(--mondrian-white)"
      />
      <rect
        x="340"
        y="211"
        width="57"
        height="26"
        fill="var(--mondrian-yellow)"
      />
    </svg>
  );
}

/** Edit a local event poster. Drag the print divider or use the arrow keys to resize it. */
export function EditorSample({ state }: EditorProps) {
  const id = useId();
  // Resizable owns the split, so start a fresh layout on confirmed reset.
  const [revision, setRevision] = useState(0);
  const [poster, setPoster] = useState(initial);
  const { accent, headline, size, bold, align } = poster;
  const edit = (changes: Partial<typeof initial>) =>
    setPoster({ ...poster, ...changes });

  const uppercase = () => edit({ headline: headline.toUpperCase() });
  const lowercase = () => edit({ headline: headline.toLowerCase() });

  return (
    <section className="mondrian-editor" aria-label="Poster editor">
      <header className="mondrian-editor-row">
        <strong>Poster studio</strong>
        <DarkModeToggle>Dark mode</DarkModeToggle>
      </header>
      <div className="mondrian-editor-row">
        <Menubar aria-label="Headline formatting">
          <MenubarMenu>
            <MenubarTrigger>Case</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onSelect={uppercase}>Uppercase</MenubarItem>
              <MenubarItem onSelect={lowercase}>Lowercase</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Align</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onSelect={() => edit({ align: 'left' })}>
                Left
              </MenubarItem>
              <MenubarItem onSelect={() => edit({ align: 'center' })}>
                Center
              </MenubarItem>
              <MenubarItem onSelect={() => edit({ align: 'right' })}>
                Right
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Headlines</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {['Open studio', 'Night school', 'Print fair'].map((text) => (
              <DropdownMenuItem
                key={text}
                onSelect={() => edit({ headline: text })}
              >
                {text}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="mondrian-editor-workspace">
        <ContextMenu>
          <ContextMenuTrigger asChild>
            <figure tabIndex={0} aria-label="Poster preview">
              <Resizable key={revision} direction="vertical">
                <ResizablePanel defaultSize={60} minSize={25}>
                  <Print accent={accent} />
                </ResizablePanel>
                <ResizableHandle aria-label="Artwork height" />
                <ResizablePanel minSize={30}>
                  <div
                    style={{
                      fontSize: `${size}px`,
                      textAlign: align,
                      fontWeight: bold ? 800 : 400,
                    }}
                  >
                    {headline}
                  </div>
                </ResizablePanel>
              </Resizable>
            </figure>
          </ContextMenuTrigger>
          <ContextMenuContent aria-label="Headline case">
            <ContextMenuItem onSelect={uppercase}>Uppercase</ContextMenuItem>
            <ContextMenuItem onSelect={lowercase}>Lowercase</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        <Tabs defaultValue={state ? 'assets' : 'type'}>
          <TabsList aria-label="Poster settings">
            <TabsTrigger value="type">Type</TabsTrigger>
            <TabsTrigger value="art">Art</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
          </TabsList>
          <TabsContent value="type">
            <div className="mondrian-editor-fields">
              <Label htmlFor={id}>Headline</Label>
              <Input
                id={id}
                value={headline}
                onChange={(event) => edit({ headline: event.target.value })}
              />
              <ButtonGroup
                type="single"
                size="sm"
                aria-label="Alignment"
                value={align}
                onValueChange={(value) => {
                  if (
                    value === 'left' ||
                    value === 'center' ||
                    value === 'right'
                  )
                    edit({ align: value });
                }}
              >
                <ButtonGroupItem value="left">Left</ButtonGroupItem>
                <ButtonGroupItem value="center">Center</ButtonGroupItem>
                <ButtonGroupItem value="right">Right</ButtonGroupItem>
              </ButtonGroup>
              <ToggleButton
                pressed={bold}
                onPressedChange={(bold) => edit({ bold })}
              >
                Bold
              </ToggleButton>
              <div className="mondrian-editor-row">
                Type size · {size}px
                <TooltipProvider>
                  <Toolbar aria-label="Adjust type size">
                    {[-step, step].map((delta) => {
                      const label =
                        delta < 0 ? 'Decrease size' : 'Increase size';
                      return (
                        <Tooltip key={delta}>
                          <TooltipTrigger asChild>
                            <ToolbarButton
                              disabled={
                                size + delta < min || size + delta > max
                              }
                              onClick={() => edit({ size: size + delta })}
                            >
                              {delta < 0 ? <Dash /> : <Plus />}
                              <VisuallyHidden>{label}</VisuallyHidden>
                            </ToolbarButton>
                          </TooltipTrigger>
                          <TooltipContent>
                            {label} by {step}px
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </Toolbar>
                </TooltipProvider>
              </div>
              <Slider
                aria-label="Type size"
                min={min}
                max={max}
                step={step}
                value={[size]}
                onValueChange={([size]) => edit({ size })}
              />
            </div>
          </TabsContent>
          <TabsContent value="art">
            <div className="mondrian-editor-fields">
              Accent · {accent}
              <ColorPicker
                aria-label="Accent"
                value={accent}
                onValueChange={(accent) => edit({ accent })}
              />
            </div>
          </TabsContent>
          <TabsContent value="assets">
            <Assets state={state} apply={edit} />
          </TabsContent>
        </Tabs>
      </div>
      <ActionRow>
        <Popover>
          <PopoverTrigger asChild>
            <Button theme="neutral">Help</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Editor help">
            Right-click the poster to change case. Drag the divider or focus it
            and press <Kbd>ArrowUp</Kbd> or <Kbd>ArrowDown</Kbd> to resize the
            print.
          </PopoverContent>
        </Popover>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button theme="red">Reset poster</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>Reset poster?</AlertDialogTitle>
            <AlertDialogDescription>
              This will discard your headline, artwork and layout changes.
            </AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  setPoster(initial);
                  setRevision(revision + 1);
                }}
              >
                Discard edits
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </ActionRow>
    </section>
  );
}
