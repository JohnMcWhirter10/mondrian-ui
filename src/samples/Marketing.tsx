import { useCallback, useId, useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/Accordion';
import { AppShell } from '../components/AppShell';
import { AspectRatio } from '../components/AspectRatio';
import { Badge } from '../components/Badge';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../components/Collapsible';
import { Button } from '../components/Button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '../components/HoverCard';
import { Link } from '../components/Link';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../components/Drawer';
import { Grid, GridItem } from '../components/Grid';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '../components/NavigationMenu';
import { Separator } from '../components/Separator';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarItem,
} from '../components/Sidebar';
import { SkipLink } from '../components/SkipLink';
import { Timeline, TimelineItem } from '../components/Timeline';
import { Heading, Text } from '../components/Typography';
import './Marketing.css';

export function MarketingSample() {
  const id = useId();
  const destination = useRef<HTMLElement | null>(null);
  const resetDestinationOnMount = useCallback((nav: HTMLElement | null) => {
    // A breakpoint change can bypass the previous menu's close callback.
    if (nav) destination.current = null;
  }, []);
  const sections = ['Workshop', 'Schedule', 'Questions'];

  return (
    <AppShell
      mainId={`${id}-main`}
      header={
        <strong className="mondrian-marketing-brand">Block Press / Open studio</strong>
      }
      rail={
        <Sidebar width="full">
          <SidebarHeader>Studio guide</SidebarHeader>
          <SidebarContent>
            <nav aria-label="Workshop sections">
              {sections.map((name) => (
                <SidebarItem key={name} asChild>
                  <a href={`#${id}-${name}`}>{name}</a>
                </SidebarItem>
              ))}
            </nav>
          </SidebarContent>
        </Sidebar>
      }
      tabletNav={
        <NavigationMenu aria-label="Workshop sections">
          <NavigationMenuList>
            {sections.map((name) => (
              <NavigationMenuItem key={name}>
                <NavigationMenuLink href={`#${id}-${name}`}>
                  {name}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      }
      mobileNav={
        <nav
          ref={resetDestinationOnMount}
          aria-label="Workshop sections"
          className="mondrian-marketing-stack"
        >
          {sections.map((name) => (
            <DrawerClose
              asChild
              key={name}
              onClick={() => {
                destination.current = document.getElementById(`${id}-${name}`);
              }}
            >
              <Button>{name}</Button>
            </DrawerClose>
          ))}
        </nav>
      }
      onMobileCloseAutoFocus={(event) => {
        if (!destination.current) return;
        event.preventDefault();
        destination.current.focus();
        destination.current = null;
      }}
    >
      <div className="mondrian-marketing-stack">
        <SkipLink href={`#${id}-Questions`}>Skip to questions</SkipLink>
        <Grid columns={{ base: 1, md: 2 }} gap="large">
          <GridItem>
            <div className="mondrian-marketing-stack">
              <div>
                <Badge theme="yellow">Free drop-in</Badge>
              </div>
              <Heading
                id={`${id}-Workshop`}
                tabIndex={-1}
                level={1}
                size="display"
                rule={false}
              >
                Print your own poster
              </Heading>
              <Text size="large">
                Cut a stencil, mix two inks and pull a set of three prints to
                take home.
              </Text>
              <Text size="medium">Every Saturday · 10 am to noon</Text>
              <div className="mondrian-marketing-actions">
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button>Plan your visit</Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Visit Block Press</DrawerTitle>
                      <DrawerDescription>
                        18 Mill Lane · Ground floor
                      </DrawerDescription>
                    </DrawerHeader>
                    <Text size="medium">
                      Enter through the courtyard opposite the tram stop. Look
                      for the red door.
                    </Text>
                    <Text size="medium">
                      Doors open at 9:50 am. We have twelve presses, available
                      in order of arrival.
                    </Text>
                  </DrawerContent>
                </Drawer>
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Link href={`#${id}-Schedule`}>See the schedule</Link>
                  </HoverCardTrigger>
                  <HoverCardContent>
                    Arrive ten minutes early to choose a press. The stencil demo
                    starts at 10 am.
                  </HoverCardContent>
                </HoverCard>
              </div>
            </div>
          </GridItem>
          <GridItem>
            <AspectRatio ratio={4 / 3}>
              <svg
                viewBox="0 0 400 300"
                width="100%"
                height="100%"
                role="img"
                aria-label="Sample poster of interlocking red and blue letterpress blocks"
              >
                <rect width="400" height="300" fill="var(--mondrian-white)" />
                <path
                  fill="var(--mondrian-red)"
                  d="M20 20H270V90H90V210H20Z M200 110H270V280H20V230H200Z"
                />
                <path
                  fill="var(--mondrian-blue)"
                  d="M110 110H180V190H110Z M290 20H380V280H290Z"
                />
              </svg>
            </AspectRatio>
          </GridItem>
        </Grid>
        <Separator />
        <Grid columns={{ base: 1, md: 2 }} gap="large">
          <GridItem>
            <div className="mondrian-marketing-stack">
              <Heading id={`${id}-Schedule`} tabIndex={-1} theme="red">
                Schedule
              </Heading>
              <Timeline aria-label="Saturday workshop">
                <TimelineItem date="10 am" dateTime="10:00">
                  Sketch and cut your stencil.
                </TimelineItem>
                <TimelineItem date="10:30 am" dateTime="10:30">
                  Mix inks and print the first layer.
                </TimelineItem>
                <TimelineItem date="11:15 am" dateTime="11:15">
                  Add a second color and hang prints to dry.
                </TimelineItem>
              </Timeline>
              <Collapsible>
                <CollapsibleTrigger>What we supply</CollapsibleTrigger>
                <CollapsibleContent>
                  Water-based inks, screens, stencil knives and three sheets of
                  A3 paper.
                </CollapsibleContent>
              </Collapsible>
            </div>
          </GridItem>
          <GridItem>
            <div className="mondrian-marketing-stack">
              <Heading id={`${id}-Questions`} tabIndex={-1} theme="blue">
                Questions
              </Heading>
              <Accordion type="single" collapsible>
                <AccordionItem value="experience">
                  <AccordionTrigger>Do I need experience?</AccordionTrigger>
                  <AccordionContent>
                    No prior printing experience needed. We demonstrate each
                    step before you try it.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="access">
                  <AccordionTrigger>Is the studio accessible?</AccordionTrigger>
                  <AccordionContent>
                    The courtyard entrance is step-free. All printing tables
                    adjust to seated height.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </GridItem>
        </Grid>
      </div>
    </AppShell>
  );
}
