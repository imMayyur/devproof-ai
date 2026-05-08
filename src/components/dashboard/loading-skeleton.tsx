export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Profile card skeleton */}
      <div className="rounded-2xl border border-white/8 bg-[#121826]/40 p-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-white/[0.06]" />
          <div className="flex-1 space-y-2.5">
            <div className="h-5 w-48 rounded-lg bg-white/[0.06]" />
            <div className="h-4 w-80 rounded-lg bg-white/[0.04]" />
            <div className="h-3 w-56 rounded-lg bg-white/[0.04]" />
          </div>
          <div className="hidden lg:flex items-center gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="text-center space-y-1">
                <div className="h-6 w-10 rounded bg-white/[0.06] mx-auto" />
                <div className="h-3 w-12 rounded bg-white/[0.04]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-white/8 bg-[#121826]/40 p-4 space-y-3">
            <div className="w-9 h-9 rounded-xl bg-white/[0.06]" />
            <div className="h-5 w-12 rounded bg-white/[0.06]" />
            <div className="h-3 w-20 rounded bg-white/[0.04]" />
          </div>
        ))}
      </div>

      {/* Main content skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-1 space-y-6">
          {/* Language chart */}
          <div className="rounded-2xl border border-white/8 bg-[#121826]/40 p-6 space-y-4">
            <div className="h-4 w-36 rounded bg-white/[0.06]" />
            <div className="h-3 w-full rounded-full bg-white/[0.04]" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-white/[0.06]" />
                <div className="h-3 flex-1 rounded bg-white/[0.04]" />
                <div className="h-3 w-8 rounded bg-white/[0.04]" />
              </div>
            ))}
          </div>
          {/* Insights */}
          <div className="rounded-2xl border border-white/8 bg-[#121826]/40 p-6 space-y-3">
            <div className="h-4 w-32 rounded bg-white/[0.06]" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/[0.02]">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06]" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-32 rounded bg-white/[0.06]" />
                  <div className="h-2.5 w-full rounded bg-white/[0.04]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Repos */}
          <div>
            <div className="h-4 w-32 rounded bg-white/[0.06] mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-white/8 bg-[#121826]/40 p-5 space-y-3">
                  <div className="h-4 w-36 rounded bg-white/[0.06]" />
                  <div className="h-3 w-full rounded bg-white/[0.04]" />
                  <div className="flex gap-3">
                    <div className="h-3 w-16 rounded bg-white/[0.04]" />
                    <div className="h-3 w-10 rounded bg-white/[0.04]" />
                    <div className="h-3 w-10 rounded bg-white/[0.04]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Activity */}
          <div className="rounded-2xl border border-white/8 bg-[#121826]/40 p-6">
            <div className="h-4 w-28 rounded bg-white/[0.06] mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.06]" />
                  <div className="flex-1 space-y-1">
                    <div className="h-3 w-24 rounded bg-white/[0.06]" />
                    <div className="h-2.5 w-16 rounded bg-white/[0.04]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
