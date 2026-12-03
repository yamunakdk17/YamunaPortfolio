export default function AdminPageHeader({ title, description }: { title?: string; description?: string }) {
  if (!title && !description) return null;
  return (
    <header className="admin-page-header">
      {title ? <h1 className="grad">{title}</h1> : null}
      {description ? <p>{description}</p> : null}
    </header>
  );
}
