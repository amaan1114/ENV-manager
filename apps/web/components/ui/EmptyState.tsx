type Props = {
  title: string;
  message: string;
  children?: React.ReactNode;
};

export function EmptyState({ title, message, children }: Props) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p className="muted">{message}</p>
      {children}
    </div>
  );
}
