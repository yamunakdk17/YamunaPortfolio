import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { STACK_LABELS, section } from '@/features/site/config';
import { TOOL_BADGES, flattenTools } from '@/features/portfolio/tools';
import type { StackGroup } from '@/features/portfolio/types';
import type { CSSProperties } from 'react';

function ToolItem({ name, hidden }: { name: string; hidden?: boolean }) {
  const [badge, color] = TOOL_BADGES[name] ?? [String(name).slice(0, 2), '#a99cba'];

  return (
    <li
      data-cursor-hover
      className="mb-3 flex h-14 items-center gap-3.5 rounded-2xl border border-[color:var(--line)] bg-[color-mix(in_srgb,var(--card)_88%,transparent)] px-[18px] font-[family-name:var(--display)] font-semibold transition-colors hover:border-[color-mix(in_srgb,var(--g1)_60%,transparent)]"
      aria-hidden={hidden ? 'true' : undefined}>
      <span
        className="grid size-[30px] flex-none place-items-center rounded-[9px] border border-[color-mix(in_srgb,var(--c)_30%,transparent)] bg-[color-mix(in_srgb,var(--c)_14%,transparent)] font-[family-name:var(--display)] text-[0.7rem] font-bold text-[color-mix(in_srgb,var(--c)_80%,var(--text))]"
        style={{ '--c': color } as CSSProperties}>
        {badge}
      </span>

      <span>{name}</span>
    </li>
  );
}

/**
 * Repeated tool list with seamless vertical scrolling.
 * The duplicated list prevents a visible jump when the animation loops.
 */
function Track({
  names,
  direction = 'up',
}: {
  names: string[];
  direction?: 'up' | 'down';
}) {
  if (!names.length) {
    return <ul className="m-0 list-none p-0" />;
  }

  const repeats = Math.max(2, Math.ceil(8 / names.length));
  const block = Array.from({ length: repeats }, () => names).flat();

  const animationClass =
    direction === 'up'
      ? 'animate-[stack-scroll-up_24s_linear_infinite]'
      : 'animate-[stack-scroll-down_24s_linear_infinite]';

  return (
    <div
      className={`absolute inset-0 flex flex-col ${animationClass} motion-reduce:animate-none`}
      style={{ willChange: 'transform' }}>
      {/* First copy */}
      <ul className="m-0 list-none p-0">
        {block.map((name, index) => (
          <ToolItem key={`first-${index}`} name={name} />
        ))}
      </ul>

      {/* Duplicate copy for seamless looping */}
      <ul className="m-0 list-none p-0" aria-hidden="true">
        {block.map((name, index) => (
          <ToolItem key={`second-${index}`} name={name} hidden />
        ))}
      </ul>
    </div>
  );
}

export default function StackSection({ stack }: { stack: StackGroup[] }) {
  const sec = section('stack');
  const tools = flattenTools(stack);

  const split = Math.ceil(tools.length / 2);
  const left = tools.slice(0, split).map((tool) => tool.name);
  const right = tools.slice(split).map((tool) => tool.name);

  return (
    <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
      {/* Component-level animation styles */}
      <style>
        {`
          @keyframes stack-scroll-up {
            from {
              transform: translateY(0);
            }
            to {
              transform: translateY(-50%);
            }
          }

          @keyframes stack-scroll-down {
            from {
              transform: translateY(-50%);
            }
            to {
              transform: translateY(0);
            }
          }
        `}
      </style>

      <SectionHead sec={sec} />

      {!tools.length ? (
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[18px]">
          <p>No tools have been added yet.</p>
        </Reveal>
      ) : (
        <>
          <Reveal className="grid grid-cols-[1fr_76px_1fr] text-[color:var(--g2)] max-[760px]:grid-cols-1 max-[760px]:[&>span:last-child]:hidden">
            <span>{STACK_LABELS[0]}</span>
            <span />
            <span>{STACK_LABELS[1]}</span>
          </Reveal>

          <Reveal className="mt-3 grid grid-cols-[1fr_76px_1fr] max-[760px]:grid-cols-2 max-[760px]:gap-5 max-[560px]:grid-cols-1">
            {/* Left tools: scroll upward */}
            <div className="relative h-[480px] overflow-hidden max-[760px]:h-[360px] max-[560px]:h-[300px] [&>ul]:mt-[34px] max-[760px]:[&>ul]:mt-0">
              <Track names={left} direction="up" />
            </div>

            {/* Existing center decoration */}
            <div
              className="relative h-[480px] w-[76px] justify-self-center before:absolute before:top-0 before:bottom-0 before:left-1/2 before:w-px before:bg-[color-mix(in_srgb,var(--g1)_55%,transparent)] max-[760px]:hidden"
              aria-hidden="true">
              <span className="absolute top-[62px] left-1/2 h-[66px] w-10 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,color-mix(in_srgb,var(--g1)_50%,transparent)_0_1px,transparent_1px_22px)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)]" />

              <span className="absolute top-[300px] left-1/2 h-[66px] w-10 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,color-mix(in_srgb,var(--g1)_50%,transparent)_0_1px,transparent_1px_22px)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)]" />

              <i className="absolute top-[22px] right-0 left-0 h-3.5 before:absolute before:inset-0 before:bg-[linear-gradient(var(--g1),var(--g1))_center/100%_1.5px_no-repeat,radial-gradient(circle_at_1px_50%,var(--g1)_2.5px,transparent_3px),radial-gradient(circle_at_calc(100%_-_1px)_50%,var(--g1)_2.5px,transparent_3px)] after:absolute after:top-1/2 after:left-1/2 after:size-[11px] after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:bg-[color:var(--g1)] after:content-['']" />

              <i className="absolute top-[220px] right-0 left-0 h-3.5 after:absolute after:top-1/2 after:left-1/2 after:size-4 after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:animate-[pulse2_3.2s_ease-in-out_infinite] after:border-2 after:border-[color:var(--g1)] after:bg-[color:var(--bg)] after:content-['']" />

              <i className="absolute right-0 bottom-4 left-0 h-3.5 before:absolute before:inset-0 before:bg-[linear-gradient(var(--g1),var(--g1))_center/100%_1.5px_no-repeat,radial-gradient(circle_at_1px_50%,var(--g1)_2.5px,transparent_3px),radial-gradient(circle_at_calc(100%_-_1px)_50%,var(--g1)_2.5px,transparent_3px)] after:absolute after:top-1/2 after:left-1/2 after:size-[11px] after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:bg-[color:var(--g1)] after:content-['']" />
            </div>

            {/* Right tools: scroll downward */}
            <div className="relative h-[480px] overflow-hidden max-[760px]:h-[360px] max-[560px]:h-[300px]">
              <Track names={right} direction="down" />
            </div>
          </Reveal>
        </>
      )}
    </section>
  );
}
