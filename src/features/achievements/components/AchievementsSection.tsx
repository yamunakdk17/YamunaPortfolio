import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';
import type { Achievement } from '@/features/portfolio/types';
import { isImageSource, safeUrl } from '@/lib/utils';
import { EmptyState } from '@/components/ui/RequestState';

export default function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
  const sec = section('achievements');
  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={sec} />
      <div className="ach">
        {achievements.length ? achievements.map((achievement) => (
          <Reveal as="article" className="acard glass" key={achievement.id}>
            <span className="badge grad">{achievement.title.slice(0, 3)}</span>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
            {achievement.issuer ? <p className="achievement-meta">{achievement.issuer}{achievement.when ? ` · ${achievement.when}` : ''}</p> : achievement.when ? <p className="achievement-meta">{achievement.when}</p> : null}
            {achievement.image && isImageSource(achievement.image) ? (
              // eslint-disable-next-line @next/next/no-img-element -- runtime-uploaded sources
              <img className="achievement-image" src={achievement.image} alt={`${achievement.title} certificate`} loading="lazy" />
            ) : null}
            {achievement.url ? <a className="achievement-link" href={safeUrl(achievement.url)} target="_blank" rel="noopener noreferrer">View certificate</a> : null}
          </Reveal>
        )) : <EmptyState>No achievements have been published yet.</EmptyState>}
      </div>
    </section>
  );
}
