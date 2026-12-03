import Link from 'next/link';
import { ArrowIcon } from '@/components/ui/Icons';
import { listMessages } from '@/features/contact/server/repository';
import { readCollection } from '@/features/portfolio/server/repository';
import { listProjects } from '@/features/projects/server/repository';
import AdminPageHeader from '@/features/admin/components/AdminPageHeader';
import { formatPortfolioDate } from '@/lib/utils';

export default async function AdminDashboardPage() {
  const [projects, messages, stack, achievements, experience] = await Promise.all([
    listProjects(),
    listMessages(),
    readCollection('stack'),
    readCollection('achievements'),
    readCollection('experience'),
  ]);
  const published = projects.filter((project) => project.published).length;
  const unread = messages.filter((message) => !message.is_read).length;
  const recentMessages = [...messages].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 5);
  const recentProjects = projects.slice(0, 5);
  const metrics = [
    ['Total projects', projects.length, `${published} published`],
    ['Draft projects', projects.length - published, 'Not visible on portfolio'],
    ['Experience records', experience.length, 'Portfolio timeline'],
    ['Messages', messages.length, `${unread} unread`],
    ['Technology items', stack.reduce((count, group) => count + group.items.length, 0), `${stack.length} groups`],
    ['Achievements', achievements.length, 'Certificates and awards'],
  ] as const;

  return <>
    <AdminPageHeader title="Portfolio dashboard" description="A live overview of your portfolio content and recent activity." />
    <section className="my-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3" aria-label="Portfolio statistics">
      {metrics.map(([label, value, detail]) => <article className="grid content-start gap-2 rounded-lg border border-border bg-card p-5 text-card-foreground" key={label}>
        <span className="text-sm text-muted-foreground">{label}</span><strong className="text-3xl leading-none">{value}</strong><small className="text-muted-foreground">{detail}</small>
      </article>)}
    </section>
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4"><div><span className="text-sm text-muted-foreground">Quick actions</span><h2 className="mt-1 text-xl font-semibold">Manage portfolio</h2></div></div>
      <div className="flex flex-wrap items-center gap-2">
        <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 [&>svg]:size-4 [&>svg]:shrink-0" href="/admin/projects">Manage projects <ArrowIcon /></Link>
        <Link className="inline-flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted" href="/admin/profile">Edit profile</Link>
        <Link className="inline-flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted" href="/admin/about">Edit about</Link>
        <Link className="inline-flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted" href="/admin/messages">View messages</Link>
      </div>
    </section>
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4"><div><span className="text-sm text-muted-foreground">Projects</span><h2 className="mt-1 text-xl font-semibold">Recent projects</h2></div><Link className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted" href="/admin/projects">View all</Link></div>
      {recentProjects.length ? recentProjects.map((project) => <article className="border-t border-border py-4 [&>p]:my-1 [&>p]:text-muted-foreground [&>small]:text-xs [&>small]:text-muted-foreground" key={project.id}>
        <b>{project.title}</b><p>{project.tags.join(', ') || 'No technologies listed'}</p>
        <small>{project.published ? 'Published' : 'Draft'} · {project.createdAt ? formatPortfolioDate(project.createdAt) : ''}</small>
      </article>) : <p>No projects yet.</p>}
    </section>
    <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4"><div><span className="text-sm text-muted-foreground">Inbox</span><h2 className="mt-1 text-xl font-semibold">Latest messages</h2></div><Link className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted" href="/admin/messages">Open inbox</Link></div>
      {recentMessages.length ? recentMessages.map((message) => <article className="border-t border-border py-4 [&>p]:my-1 [&>p]:text-muted-foreground [&>small]:text-xs [&>small]:text-muted-foreground" key={message.id}>
        <b>{message.subject || 'Portfolio message'}</b><p>{message.name} · {message.email}</p>
        <small>{formatPortfolioDate(message.createdAt, true)} · {message.is_read ? 'Read' : 'Unread'}</small>
      </article>) : <p>No recent messages.</p>}
    </section>
  </>;
}
