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
    <section className="admin-metrics" aria-label="Portfolio statistics">
      {metrics.map(([label, value, detail]) => <article className="rcard glass" key={label}>
        <span>{label}</span><strong>{value}</strong><small>{detail}</small>
      </article>)}
    </section>
    <section className="rcard glass admin-content">
      <div className="admin-section-head"><div><span className="chip">Quick actions</span><h2>Manage portfolio</h2></div></div>
      <div className="admin-row-actions">
        <Link className="btn btn-grad" href="/admin/projects">Manage projects <ArrowIcon /></Link>
        <Link className="btn btn-out" href="/admin/profile">Edit profile</Link>
        <Link className="btn btn-out" href="/admin/about">Edit about</Link>
        <Link className="btn btn-out" href="/admin/messages">View messages</Link>
      </div>
    </section>
    <section className="rcard glass admin-content">
      <div className="admin-section-head"><div><span className="chip">Projects</span><h2>Recent projects</h2></div><Link className="btn btn-out mini" href="/admin/projects">View all</Link></div>
      {recentProjects.length ? recentProjects.map((project) => <article className="admin-message" key={project.id}>
        <b>{project.title}</b><p>{project.tags.join(', ') || 'No technologies listed'}</p>
        <small>{project.published ? 'Published' : 'Draft'} · {project.createdAt ? formatPortfolioDate(project.createdAt) : ''}</small>
      </article>) : <p>No projects yet.</p>}
    </section>
    <section className="rcard glass admin-content">
      <div className="admin-section-head"><div><span className="chip">Inbox</span><h2>Latest messages</h2></div><Link className="btn btn-out mini" href="/admin/messages">Open inbox</Link></div>
      {recentMessages.length ? recentMessages.map((message) => <article className="admin-message" key={message.id}>
        <b>{message.subject || 'Portfolio message'}</b><p>{message.name} · {message.email}</p>
        <small>{formatPortfolioDate(message.createdAt, true)} · {message.is_read ? 'Read' : 'Unread'}</small>
      </article>) : <p>No recent messages.</p>}
    </section>
  </>;
}
