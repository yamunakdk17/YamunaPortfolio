import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';
import type { Achievement } from '@/features/portfolio/types';
import { isImageSource, safeUrl } from '@/lib/utils';
import { EmptyState } from '@/components/ui/RequestState';

function isPdfSource(url: string) {
  return /\.pdf(?:$|[?#])/i.test(url);
}

export default function AchievementsSection({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const sec = section('achievements');

  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
      <SectionHead sec={sec} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-[18px]">
        {achievements.length ? (
          achievements.map((achievement) => {
            const certificateUrl = achievement.url ? safeUrl(achievement.url) : '';

            const isPdf = certificateUrl ? isPdfSource(certificateUrl) : false;

            return (
              <Reveal
                as="article"
                className="flex flex-col gap-3 rounded-[28px] border border-[color:var(--line)] bg-[color:var(--card)] p-[26px]"
                key={achievement.id}>
                <span className="grid size-12 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--g1)_45%,var(--line))] bg-[color-mix(in_srgb,var(--g1)_9%,transparent)] font-[family-name:var(--display)] text-sm font-bold text-[color:var(--g2)]">
                  {achievement.title.slice(0, 3)}
                </span>

                <h3 className="mt-1.5 font-[family-name:var(--display)] text-xl leading-[1.2] font-bold">
                  {achievement.title}
                </h3>

                <p className="m-0 text-[0.97rem] text-[color:var(--muted)]">
                  {achievement.description}
                </p>

                {achievement.issuer ? (
                  <p className="m-0 text-[0.85rem] text-[color:var(--muted)]">
                    {achievement.issuer}
                    {achievement.when ? ` · ${achievement.when}` : ''}
                  </p>
                ) : achievement.when ? (
                  <p className="m-0 text-[0.85rem] text-[color:var(--muted)]">
                    {achievement.when}
                  </p>
                ) : null}

                {/* Certificate image */}
                {achievement.image && isImageSource(achievement.image) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="w-full max-h-[220px] rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] object-contain"
                    src={achievement.image}
                    alt={`${achievement.title} certificate`}
                    loading="lazy"
                  />
                ) : null}

                {/* PDF certificate preview */}
                {isPdf ? (
                  <div className="flex min-h-[150px] flex-col items-center justify-center gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--bg)] p-5 text-center">
                    <span className="text-4xl" aria-hidden="true">
                      📄
                    </span>

                    <p className="m-0 font-semibold">PDF Certificate</p>

                    <p className="m-0 text-sm text-[color:var(--muted)]">
                      Open or download this certificate.
                    </p>
                  </div>
                ) : null}

                {/* Certificate actions */}
                {certificateUrl ? (
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                    <a
                      className="font-semibold text-[color:var(--g2)] no-underline hover:underline"
                      href={certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      {isPdf ? 'View PDF' : 'View certificate'}
                    </a>

                    {isPdf ? (
                      <a
                        className="font-semibold text-[color:var(--muted)] no-underline hover:text-[color:var(--g2)]"
                        href={certificateUrl}
                        download>
                        Download PDF
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </Reveal>
            );
          })
        ) : (
          <EmptyState>No achievements have been published yet.</EmptyState>
        )}
      </div>
    </section>
  );
}
