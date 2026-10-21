export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3">
        <div className="h-5 w-20 animate-pulse rounded-full bg-black/10" />
        <div className="h-11 w-44 animate-pulse rounded-lg bg-black/10" />
        <div className="h-6 w-72 max-w-full animate-pulse rounded-full bg-black/5" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div className="hidden flex-col gap-6 lg:flex">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-2xl bg-black/5"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-3">
              <div className="aspect-[4/5] w-full animate-pulse rounded-2xl bg-black/5" />
              <div className="h-3 w-16 animate-pulse rounded-full bg-black/10" />
              <div className="h-4 w-3/4 animate-pulse rounded-full bg-black/10" />
              <div className="h-4 w-20 animate-pulse rounded-full bg-black/10" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
