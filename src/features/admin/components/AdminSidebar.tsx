'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Award, BriefcaseBusiness, ChevronRight, CircleUserRound,
  Code2, GraduationCap, House, Info, Mail, Menu, MessageSquareText,
  PanelLeftClose, Settings, X,
} from 'lucide-react';
import SignOutButton from './SignOutButton';

const LINKS = [
  { href: '/admin', label: 'Dashboard', icon: House },
  { href: '/admin/profile', label: 'Profile', icon: CircleUserRound },
  { href: '/admin/projects', label: 'Projects', icon: BriefcaseBusiness },
  { href: '/admin/about', label: 'About', icon: Info },
  { href: '/admin/stack', label: 'Technology Stack', icon: Code2 },
  { href: '/admin/experience', label: 'Experience', icon: BriefcaseBusiness },
  { href: '/admin/education', label: 'Education', icon: GraduationCap },
  { href: '/admin/achievements', label: 'Achievements', icon: Award },
  { href: '/admin/contact', label: 'Contact', icon: Mail },
  { href: '/admin/messages', label: 'Messages', icon: MessageSquareText },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href: string) => href === '/admin'
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="admin-mobile-bar">
        <Link className="admin-brand" href="/admin">Portfolio Admin</Link>
        <button className="admin-icon-button" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && <button type="button" className="admin-drawer-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`admin-sidebar${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}>
        <div className="admin-sidebar-top">
          <Link className="admin-brand" href="/admin" title="Portfolio Admin">
            <span className="admin-brand-mark">P</span><span className="admin-brand-label">Portfolio Admin</span>
          </Link>
          <button className="admin-icon-button admin-collapse-button" type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed((value) => !value)}>
            {collapsed ? <ChevronRight size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>
        <div className="admin-user-card">
          <span className="admin-user-avatar">A</span>
          <span className="admin-user-copy"><strong>Portfolio Admin</strong><small>Administrator</small></span>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return <Link key={href} href={href} title={collapsed ? label : undefined} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
            </Link>;
          })}
        </nav>
        <div className="admin-sidebar-actions">
          <Link className="admin-view-site" href="/" title={collapsed ? 'View portfolio' : undefined}>↗ <span>View portfolio</span></Link>
          <SignOutButton />
        </div>
      </aside>
    </>
  );
}
