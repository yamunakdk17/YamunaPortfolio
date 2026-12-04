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
  const hideLabels = collapsed && !mobileOpen;

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href: string) => href === '/admin'
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="sticky top-0 z-[45] flex h-[58px] items-center justify-between border-b border-border bg-card px-4 lg:hidden">
        <Link className="flex items-center gap-2.5 font-[family-name:var(--display)] text-sm font-bold text-foreground no-underline" href="/admin">Portfolio Admin</Link>
        <button className="grid size-[34px] place-items-center rounded-lg border border-border bg-background text-foreground" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {mobileOpen && <button type="button" className="fixed inset-0 z-[55] border-0 bg-black/40 lg:hidden" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside data-collapsed={collapsed ? 'true' : undefined} className={`fixed inset-y-0 left-0 z-[60] flex h-dvh w-[min(290px,calc(100vw-54px))] -translate-x-[105%] flex-col gap-3.5 overflow-x-hidden border-r border-border bg-card px-3 py-[18px] shadow-[12px_0_36px_rgb(0_0_0/12%)] transition-transform duration-200 lg:sticky lg:top-0 lg:h-svh lg:w-64 lg:translate-x-0 lg:shadow-none ${collapsed ? 'lg:w-[76px]' : ''} ${mobileOpen ? 'translate-x-0' : ''}`}>
        <div className={`flex min-h-[42px] items-center justify-between ${hideLabels ? 'lg:flex-col' : ''}`}>
          <Link className={`flex min-w-0 items-center gap-2.5 px-1.5 py-1 font-[family-name:var(--display)] text-[0.95rem] font-bold text-foreground no-underline ${hideLabels ? 'lg:justify-center' : ''}`} href="/admin" title="Portfolio Admin">
            <span className="grid size-[34px] flex-none place-items-center rounded-[10px] bg-primary text-primary-foreground font-bold">P</span>{!hideLabels && <span className="truncate">Portfolio Admin</span>}
          </Link>
          <button className="hidden size-[34px] flex-none place-items-center rounded-lg border border-border bg-background text-foreground lg:grid" type="button" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed((value) => !value)}>
            {collapsed ? <ChevronRight size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>
        <div className={`flex items-center gap-2.5 border-y border-border px-2 py-3 ${hideLabels ? 'lg:justify-center' : ''}`}>
          <span className="grid size-8 flex-none place-items-center rounded-full bg-muted text-foreground">A</span>
          {!hideLabels && <span className="grid min-w-0 gap-0.5"><strong className="text-xs">Portfolio Admin</strong><small className="text-[0.7rem] text-muted-foreground">Administrator</small></span>}
        </div>
        <nav className="flex min-h-0 flex-1 flex-col gap-[3px] overflow-y-auto" aria-label="Admin navigation">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return <Link key={href} href={href} title={hideLabels ? label : undefined} className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm whitespace-nowrap text-muted-foreground no-underline transition-colors hover:bg-muted hover:text-foreground ${active ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground' : ''} ${hideLabels ? 'lg:justify-center lg:px-0' : ''}`} aria-current={active ? 'page' : undefined}>
              <Icon className="flex-none" size={18} strokeWidth={1.8} />{!hideLabels && <span>{label}</span>}
            </Link>;
          })}
        </nav>
        <div className={`mt-auto grid gap-2 ${hideLabels ? 'lg:[&_[data-slot=signout-label]]:hidden lg:[&_[data-slot=signout-button]]:size-10' : ''}`}>
          <Link className={`flex min-h-[38px] items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground no-underline hover:bg-muted hover:text-foreground ${hideLabels ? 'lg:justify-center lg:px-0' : ''}`} href="/" title={hideLabels ? 'View portfolio' : undefined}>↗ {!hideLabels && <span>View portfolio</span>}</Link>
          <SignOutButton />
        </div>
      </aside>
    </>
  );
}
