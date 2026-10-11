export default function Loading() {
  return (
    <div className="bg-canvas min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 animate-pulse">
        <div className="h-4 w-32 bg-caramel/15 rounded-full mb-6" />
        <div className="h-12 w-2/3 max-w-md bg-caramel/20 rounded-xl mb-4" />
        <div className="h-4 w-1/2 max-w-sm bg-caramel/15 rounded-full mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-surface rounded-2xl p-4 border border-line space-y-4">
              <div className="aspect-[3/4] bg-canvas/70 rounded-xl" />
              <div className="h-4 w-3/4 bg-caramel/15 rounded-full" />
              <div className="h-3 w-1/3 bg-caramel/10 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
