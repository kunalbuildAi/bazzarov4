export default function Loading() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-16 md:py-24 animate-pulse">
      <div className="h-4 w-24 bg-ink/10 rounded mb-6" />
      <div className="h-12 w-2/3 bg-ink/10 rounded mb-4" />
      <div className="h-4 w-1/2 bg-ink/10 rounded mb-12" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="h-4 w-3/4 bg-ink/10 rounded mb-2" />
            <div className="h-4 w-1/3 bg-ink/10 rounded mb-3" />
            <div className="aspect-[3/4] bg-ink/10 rounded-brand" />
          </div>
        ))}
      </div>
    </div>
  );
}
