import type { Tool } from '@/features/portfolio/types';

interface Props {
  tools: Tool[];
  busyId: string;
  onEdit: (tool: Tool) => void;
  onDelete: (tool: Tool) => void;
}

export default function ToolsTable({ tools, busyId, onEdit, onDelete }: Props) {
  if (!tools.length) return <p className="my-5 text-muted-foreground">No tools have been added yet.</p>;

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left [&_th]:border-t [&_th]:border-border [&_th]:p-3 [&_th]:text-sm [&_th]:font-medium [&_th]:text-muted-foreground [&_td]:border-t [&_td]:border-border [&_td]:p-3 [&_td]:align-middle">
        <thead>
          <tr>
            <th>Tool</th>
            <th>Category</th>
            <th>Column</th>
            <th>Order</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((tool) => (
            <tr key={tool.id}>
              <td>
                <strong>{tool.name}</strong>
              </td>
              <td>{tool.category}</td>
              <td>{tool.side === 'front' ? 'Front' : 'Back'}</td>
              <td>{tool.order}</td>
              <td>
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">Active</span>
              </td>
              <td>
                <div className="flex flex-wrap items-center gap-2">
                  <button className="rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50" type="button" onClick={() => onEdit(tool)} disabled={Boolean(busyId)}>
                    Edit
                  </button>
                  <button className="rounded-md border border-border px-3 py-1.5 text-sm text-destructive hover:bg-muted disabled:opacity-50" type="button" onClick={() => onDelete(tool)} disabled={busyId === tool.id}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
