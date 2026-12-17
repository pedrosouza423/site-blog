// Server Component. O Next envolve page.tsx em <Suspense fallback={<Loading />}>:
// esta UI é enviada primeiro (e pré-buscada nos links) enquanto o post carrega.
function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-full bg-gray-500 ${className}`} />;
}

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Carregando post"
      className="mx-auto w-full max-w-3xl px-6 pt-6 md:pt-12"
    >
      <div className="mb-6 flex items-center justify-between">
        <Bar className="h-5 w-32" />
        <Bar className="h-10 w-44 rounded-lg md:h-12" />
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-500 bg-gray-600">
        <div className="aspect-[3/1] animate-pulse bg-gray-500 md:aspect-[5/2]" />
        <div className="flex flex-col gap-6 p-6 md:p-10">
          <Bar className="h-8 w-3/4" />
          <div className="flex items-center gap-3">
            <div className="size-12 animate-pulse rounded-full bg-gray-500" />
            <div className="flex flex-col gap-2">
              <Bar className="h-4 w-32" />
              <Bar className="h-3 w-40" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-full" />
            <Bar className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    </main>
  );
}
