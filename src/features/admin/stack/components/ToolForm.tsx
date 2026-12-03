'use client';

import { useState, type FormEvent } from 'react';
import type { Tool } from '@/features/portfolio/types';

export type ToolPayload = Pick<Tool, 'name' | 'category' | 'side' | 'order'>;

interface Props {
  tool: Tool | null;
  categories: string[];
  defaultOrder: number;
  busy: boolean;
  onSubmit: (payload: ToolPayload) => Promise<boolean>;
  onCancel: () => void;
}

export default function ToolForm(props: Props) {
  return <ToolFormFields key={props.tool?.id ?? 'new'} {...props} />;
}

function ToolFormFields({ tool, categories, defaultOrder, busy, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<ToolPayload>({
    name: tool?.name ?? '',
    category: tool?.category ?? '',
    side: tool?.side ?? 'front',
    order: tool?.order ?? defaultOrder,
  });
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const payload = { ...form, name: form.name.trim(), category: form.category.trim() };
    if (!payload.name || !payload.category) {
      setError('Tool name and category are required.');
      return;
    }
    if (!Number.isInteger(payload.order) || payload.order < 0) {
      setError('Display order must be zero or greater.');
      return;
    }
    setError('');
    if (await onSubmit(payload) && !tool) {
      setForm({ name: '', category: payload.category, side: payload.side, order: payload.order + 1 });
    }
  };

  return (
    <form className="grid max-w-[680px] gap-4 [&>label]:grid [&>label]:gap-2 [&>label]:text-sm [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-input [&_input]:bg-background [&_input]:px-3 [&_input]:py-2 [&_select]:w-full [&_select]:rounded-md [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-3 [&_select]:py-2" onSubmit={submit}>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <label>
        Tool name
        <input
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          placeholder="React"
          required
        />
      </label>
      <label>
        Category
        <input
          value={form.category}
          list="tool-categories"
          onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
          required
        />
        <datalist id="tool-categories">
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
      </label>
      <label>
        Column
        <select
          value={form.side}
          onChange={(event) => setForm((current) => ({ ...current, side: event.target.value === 'back' ? 'back' : 'front' }))}>
          <option value="front">Left / Front</option>
          <option value="back">Right / Back</option>
        </select>
      </label>
      <label>
        Display order
        <input
          type="number"
          min="0"
          value={form.order}
          onChange={(event) => setForm((current) => ({ ...current, order: Number(event.target.value) }))}
        />
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <button className="inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50" type="submit" disabled={busy}>
          {busy ? 'Saving...' : tool ? 'Save changes' : 'Add tool'}
        </button>
        {tool ? (
          <button className="inline-flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50" type="button" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
