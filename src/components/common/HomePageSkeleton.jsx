
function HomePageSkeleton() {
  return (
    <div className="animate-pulse space-y-16 py-12">
      {/* Promotional banner skeleton */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[280px] overflow-hidden rounded-3xl bg-slate-200 md:grid-cols-2">
          <div className="space-y-5 p-8 sm:p-12">
            <div className="h-4 w-32 rounded bg-slate-300" />
            <div className="h-10 w-full max-w-sm rounded bg-slate-300" />
            <div className="h-4 w-full max-w-md rounded bg-slate-300" />
            <div className="h-11 w-32 rounded-xl bg-slate-300" />
          </div>
          <div className="hidden bg-slate-300 md:block" />
        </div>
      </section>

      {/* Category skeleton */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <div className="h-3 w-32 rounded bg-slate-200" />
          <div className="h-8 w-64 rounded bg-slate-200" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {Array.from({ length: 8 }, (_, index) => (
            <div
              key={index}
              className="flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5"
            >
              <div className="h-16 w-16 rounded-2xl bg-slate-200" />
              <div className="mt-4 h-4 w-20 rounded bg-slate-200" />
              <div className="mt-2 h-3 w-24 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </section>

      {/* Product skeleton */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <div className="h-3 w-32 rounded bg-slate-200" />
          <div className="h-8 w-64 rounded bg-slate-200" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-4"
            >
              <div className="aspect-square rounded-xl bg-slate-200" />
              <div className="mt-4 h-3 w-20 rounded bg-slate-200" />
              <div className="mt-3 h-4 w-full rounded bg-slate-200" />
              <div className="mt-3 h-5 w-24 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePageSkeleton
