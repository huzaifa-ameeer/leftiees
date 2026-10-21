export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8">
        <div className="h-4 w-16 animate-pulse rounded-full bg-black/10" />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="aspect-[4/5] w-full animate-pulse rounded-3xl bg-black/5" />

          <div className="flex flex-col gap-4">
            <div className="h-3 w-24 animate-pulse rounded-full bg-black/10" />
            <div className="h-9 w-3/4 animate-pulse rounded-lg bg-black/10" />
            <div className="h-6 w-28 animate-pulse rounded-full bg-black/10" />
            <div className="flex flex-col gap-2 pt-2">
              <div className="h-4 w-full animate-pulse rounded-full bg-black/5" />
              <div className="h-4 w-full animate-pulse rounded-full bg-black/5" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-black/5" />
            </div>
            <div className="h-12 w-full animate-pulse rounded-full bg-black/10" />
          </div>
        </div>
      </div>
    </main>
  );
}
