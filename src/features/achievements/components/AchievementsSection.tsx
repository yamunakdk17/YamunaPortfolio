import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';
import type { Achievement } from '@/features/portfolio/types';
import { isImageSource, safeUrl } from '@/lib/utils';
import { EmptyState } from '@/components/ui/RequestState';

export default function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
  const sec = section('achievements');
  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
      <SectionHead sec={sec} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-[18px]">
        {achievements.length ? achievements.map((achievement) => (
          <Reveal as="article" className="flex flex-col gap-3 rounded-[28px] border border-[color:var(--line)] bg-[color:var(--card)] p-[26px]" key={achievement.id}>
            <span className="grid size-12 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--g1)_45%,var(--line))] bg-[color-mix(in_srgb,var(--g1)_9%,transparent)] bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)] bg-clip-text font-[family-name:var(--display)] text-sm font-bold text-transparent">{achievement.title.slice(0, 3)}</span>
            <h3 className="mt-1.5 font-[family-name:var(--display)] text-xl leading-[1.2] font-bold">{achievement.title}</h3>
            <p className="m-0 text-[0.97rem] text-[color:var(--muted)]">{achievement.description}</p>
            {achievement.issuer ? <p className="m-0 text-[0.85rem] text-[color:var(--muted)]">{achievement.issuer}{achievement.when ? ` · ${achievement.when}` : ''}</p> : achievement.when ? <p className="m-0 text-[0.85rem] text-[color:var(--muted)]">{achievement.when}</p> : null}
            {achievement.image && isImageSource(achievement.image) ? (
              // eslint-disable-next-line @next/next/no-img-element -- runtime-uploaded sources
              <img className="w-full max-h-[220px] rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] object-contain" src={achievement.image} alt={`${achievement.title} certificate`} loading="lazy" />
            ) : null}
            {achievement.url ? <a className="mt-auto font-semibold text-[color:var(--g2)] no-underline hover:underline" href={safeUrl(achievement.url)} target="_blank" rel="noopener noreferrer">View certificate</a> : null}
          </Reveal>
        )) : <EmptyState>No achievements have been published yet.</EmptyState>}
      </div>
    </section>
  );
}
