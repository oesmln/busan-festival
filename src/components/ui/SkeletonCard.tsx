export default function SkeletonCard({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`flex flex-col h-full min-h-[400px] overflow-hidden rounded-[2rem] bg-zinc-900/50 shadow-sm ring-1 ring-white/5 animate-pulse ${featured ? 'md:col-span-2' : ''}`}>
      <div className="p-6 sm:p-8 flex flex-col h-full justify-end relative">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-zinc-800/20" />
        <div className="relative z-10 w-full space-y-4">
          <div className="h-8 w-3/4 rounded-lg bg-white/10" />
          <div className="h-4 w-full rounded-lg bg-white/10 mt-2" />
          <div className="h-4 w-5/6 rounded-lg bg-white/10" />
        </div>
      </div>
    </div>
  );
}
