export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center py-32">
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-black/15 border-t-foreground motion-reduce:animate-none"
      />
      <span className="sr-only">Loading</span>
    </div>
  );
}
