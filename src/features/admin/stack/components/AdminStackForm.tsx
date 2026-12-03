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
        <p className="admin-error" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      ) : null}

      <section className="rcard glass admin-content">
        <div className="admin-section-head">
          <div>
            <span className="chip">Content</span>
            <h2>{editing ? 'Edit tool' : 'Add tool'}</h2>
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

      <section className="rcard glass admin-content">
        <div className="admin-section-head">
          <div>
            <span className="chip">Current tools</span>
            <h2>{tools.length} tools</h2>
          </div>
          <button className="btn btn-out mini" type="button" onClick={() => router.refresh()} disabled={saving}>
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
