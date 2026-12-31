import { useId } from 'react';
import { Avatar, AvatarFallback } from '../components/Avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../components/Breadcrumb';
import { Link } from '../components/Link';
import './Blog.css';

const title = 'The last train home';

export const BlogSample = () => {
  const titleId = useId();
  const commentsId = useId();
  const blogsId = useId();

  return (
    <div className="mondrian-blog">
      <Breadcrumb theme="red">
        <BreadcrumbList>
          <BreadcrumbItem>Blog</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>Wayfinding</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <article aria-labelledby={titleId}>
        <h1 id={titleId}>{title}</h1>
        <div className="mondrian-blog-byline">
          <Avatar aria-hidden="true">
            <AvatarFallback>MP</AvatarFallback>
          </Avatar>
          <div>
            <strong>Mina Park</strong>
            <time dateTime="2026-05-12">May 12, 2026</time>
          </div>
        </div>
        <p>
          At 11:48, the departure board dropped the last train home. I was still
          on the platform. So were six other people, all looking up at the same
          empty row.
        </p>
        <p>
          The board lists trains until the minute they leave. That works all
          day, when the next one slides into place. At night, the most useful
          line on the board might be the one that says “Last train departed.
          Night bus outside the east exit.”
        </p>
      </article>
      <section aria-labelledby={commentsId}>
        <h2 id={commentsId}>Comments</h2>
        <ol>
          <li className="mondrian-blog-byline">
            <Avatar size="sm" theme="yellow" aria-hidden="true">
              <AvatarFallback>JB</AvatarFallback>
            </Avatar>
            <div>
              <strong>Jo Bell</strong>
              <p>
                Our station paints a line from the platform to the night bus
                stop. You can follow it even when the signs are off.
              </p>
            </div>
          </li>
          <li className="mondrian-blog-byline">
            <Avatar size="sm" theme="red" aria-hidden="true">
              <AvatarFallback>SL</AvatarFallback>
            </Avatar>
            <div>
              <strong>Sam Lee</strong>
              <p>
                I’d add the time of the first train tomorrow. I work nights and
                often get there before the board wakes up.
              </p>
            </div>
          </li>
        </ol>
      </section>
      <aside aria-labelledby={blogsId}>
        <h2 id={blogsId}>Other blogs</h2>
        <ul>
          <li>
            <Link asChild>
              <span>Street Type</span>
            </Link>{' '}
            — Lettering in public spaces
          </li>
          <li>
            <Link asChild>
              <span>Platform Notes</span>
            </Link>{' '}
            — Stories from the railway
          </li>
        </ul>
      </aside>
    </div>
  );
};
