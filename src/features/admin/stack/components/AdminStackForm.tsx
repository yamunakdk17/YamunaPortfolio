'use client';

import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { saveAdminStack } from '../api';
import { buildStack, flattenTools } from '@/features/portfolio/tools';
import type { StackGroup } from '../types';
import type { Tool } from '@/features/portfolio/types';
import ToolForm, { type ToolPayload } from './ToolForm';
import ToolsTable from './ToolsTable';

export default function AdminStackForm({ initial }: { initial: StackGroup[] }) {
  const router = useRouter();
  const [groups, setGroups] = useState(initial);
  const [editing, setEditing] = useState<Tool | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const tools = useMemo(() => flattenTools(groups), [groups]);
  const categories = useMemo(() => [...new Set(tools.map((tool) => tool.category))], [tools]);

  const persist = async (next: Tool[]) => {
    const saved = await saveAdminStack(buildStack(next, groups));
    setGroups(saved);
    router.refresh();
  };

  const reindex = (list: Tool[]) => list.map((tool, index) => ({ ...tool, order: index }));
  const duplicate = (name: string, ignoreIndex = -1) =>
    tools.some((tool, index) => index !== ignoreIndex && tool.name.toLowerCase() === name.toLowerCase());

  const submit = async (payload: ToolPayload): Promise<boolean> => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const next = [...tools];
      if (editing) {
        const index = next.findIndex((tool) => tool.id === editing.id);
        if (index < 0) throw new Error('Tool not found.');
        if (duplicate(payload.name, index)) throw new Error(`${payload.name} already exists.`);
        const current = tools[index];
        next.splice(index, 1);
        next.splice(Math.min(Math.max(payload.order, 0), next.length), 0, { ...current, ...payload });
        await persist(reindex(next));
        setNotice('Tool updated successfully.');
      } else {
        if (duplicate(payload.name)) throw new Error(`${payload.name} already exists.`);
        next.splice(Math.min(Math.max(payload.order, 0), next.length), 0, { ...payload, id: '' });
        await persist(reindex(next));
        setNotice('Tool added successfully.');
      }
      setEditing(null);
      return true;
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not save the tool.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const remove = async (tool: Tool) => {
    if (!window.confirm(`Delete "${tool.name}" from your portfolio tools?`)) return;
    setBusyId(tool.id);
    setError('');
    setNotice('');
    try {
      await persist(reindex(tools.filter((entry) => entry.id !== tool.id)));
      if (editing?.id === tool.id) setEditing(null);
      setNotice('Tool deleted successfully.');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not delete the tool.');
    } finally {
      setBusyId('');
    }
  };

  return (
    <>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
          {notice}
        </p>
      ) : null}

      <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground max-sm:p-4">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-sm text-muted-foreground">Content</span>
            <h2 className="mt-1 text-xl font-semibold">{editing ? 'Edit tool' : 'Add tool'}</h2>
          </div>
        </div>
        <ToolForm
          tool={editing}
          categories={categories}
          defaultOrder={tools.length}
          onSubmit={submit}
          onCancel={() => setEditing(null)}
          busy={saving}
        />
      </section>

      <section className="my-5 rounded-lg border border-border bg-card p-6 text-card-foreground max-sm:p-4">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-sm text-muted-foreground">Current tools</span>
            <h2 className="mt-1 text-xl font-semibold">{tools.length} tools</h2>
          </div>
          <button className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50" type="button" onClick={() => router.refresh()} disabled={saving}>
            Refresh
          </button>
        </div>
        <ToolsTable
          tools={tools}
          busyId={busyId}
          onEdit={(tool) => {
            setEditing(tool);
            setError('');
            setNotice('');
          }}
          onDelete={remove}
        />
      </section>
    </>
  );
}
