"use client";

import { useRouter } from "next/navigation";

import { WAIST_OPTIONS } from "@/lib/waist";

export default function WaistSearch({ className }: { className?: string }) {
  const router = useRouter();

  function search(waist: number) {
    router.push(`/explore?waist=${waist}`);
  }

  return (
    <div className={`flex flex-col gap-3 ${className ?? ""}`}>
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
        Shop by waist
      </span>
      <div className="flex flex-wrap gap-2">
        {WAIST_OPTIONS.map((waist) => (
          <button
            key={waist}
            type="button"
            onClick={() => search(waist)}
            aria-label={`Shop waist ${waist} inch`}
            className="flex h-10 min-w-10 items-center justify-center rounded-lg border border-black/15 px-3 text-sm text-zinc-600 transition-colors hover:border-denim hover:bg-denim/5 hover:text-foreground focus-visible:border-denim"
          >
            {waist}
          </button>
        ))}
      </div>
    </div>
  );
}
