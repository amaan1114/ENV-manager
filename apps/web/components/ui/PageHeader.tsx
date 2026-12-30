type Props = {
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
};

export function PageHeader({ title, description, children }: Props) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {description && <p className="muted">{description}</p>}
      </div>
      {children && <div className="actions">{children}</div>}
    </header>
  );
}
