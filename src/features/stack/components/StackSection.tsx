import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { STACK_LABELS, section } from '@/features/site/config';
import { TOOL_BADGES, flattenTools } from '@/features/portfolio/tools';
import type { StackGroup } from '@/features/portfolio/types';
import type { CSSProperties } from 'react';

function ToolItem({ name, hidden }: { name: string; hidden?: boolean }) {
  const [badge, color] = TOOL_BADGES[name] ?? [String(name).slice(0, 2), '#a99cba'];
  return (
    <li className="kit-item" aria-hidden={hidden ? 'true' : undefined}>
      <span className="tool-chip" style={{ '--c': color } as CSSProperties}>
        {badge}
      </span>
      <span>{name}</span>
    </li>
  );
}

/** A list repeated until it is tall enough, then doubled so the scroll loop is seamless. */
function Track({ names }: { names: string[] }) {
  if (!names.length) return <ul className="kit-track" />;
  const repeats = Math.max(1, Math.ceil(8 / names.length));
  const block = Array.from({ length: repeats }, () => names).flat();
  return (
    <ul className="kit-track">
      {block.map((name, index) => (
        <ToolItem key={`a${index}`} name={name} />
      ))}
      {block.map((name, index) => (
        <ToolItem key={`b${index}`} name={name} hidden />
      ))}
    </ul>
  );
}

export default function StackSection({ stack }: { stack: StackGroup[] }) {
  const sec = section('stack');
  const tools = flattenTools(stack);
  const split = Math.ceil(tools.length / 2);
  const left = tools.slice(0, split).map((tool) => tool.name);
  const right = tools.slice(split).map((tool) => tool.name);

  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={sec} />
      {!tools.length ? (
        <Reveal className="stack">
          <p>No tools have been added yet.</p>
        </Reveal>
      ) : (
        <>
          <Reveal className="kit-labels">
            <span>{STACK_LABELS[0]}</span>
            <span />
            <span>{STACK_LABELS[1]}</span>
          </Reveal>
          <Reveal className="kit">
            <div className="kit-win kit-left">
              <Track names={left} />
            </div>
            <div className="spine" aria-hidden="true">
              <span className="ticks t1" />
              <span className="ticks t2" />
              <i className="orn top" />
              <i className="orn mid" />
              <i className="orn bot" />
            </div>
            <div className="kit-win kit-right">
              <Track names={right} />
            </div>
          </Reveal>
        </>
      )}
    </section>
  );
}
