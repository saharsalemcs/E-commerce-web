export function AuthHeading({ title, children }) {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="text-muted">{children}</p>
    </div>
  );
}
