export default function AdminPageHeader({ title, description }: { title?: string; description?: string }) {
  if (!title && !description) return null;
  return (
    <header className="mb-5">
      {title ? <h1 className="mb-1.5 font-[family-name:var(--display)] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-bold">{title}</h1> : null}
      {description ? <p className="m-0 text-muted-foreground">{description}</p> : null}
    </header>
  );
}
