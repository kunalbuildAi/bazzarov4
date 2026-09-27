export function InfoBox({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-ink/15 rounded-brand p-6 grid grid-cols-[100px_1fr] md:grid-cols-[120px_1fr] gap-6">
      <h3 className="text-[11px] uppercase tracking-widest-plus text-ink/60 font-normal self-start">
        {label}
      </h3>
      <div className="space-y-3 text-sm text-ink/70 leading-relaxed">
        {children}
      </div>
    </div>
  );
}
