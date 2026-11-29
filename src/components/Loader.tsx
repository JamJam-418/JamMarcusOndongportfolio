export default function Loader() {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="dark portfolio-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-neutral-950 text-white"
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div className="absolute inset-0 animate-pulse rounded-full border border-dashed border-blue-600/40" />
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-black bg-white text-3xl font-black text-black shadow-lg dark:border-blue-500">
          JM
        </div>
      </div>

      <h1 className="mt-8 text-3xl font-extrabold tracking-[0.3em]">
        JAM<span className="text-blue-600">.</span>DEV
      </h1>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
        Jam Marcus Ondong • Design • Code
      </p>

      <div className="mt-8 w-80 max-w-[80vw]">
        <div className="h-1 w-full overflow-hidden rounded bg-neutral-200 dark:bg-neutral-800">
          <div className="portfolio-loader-progress h-full rounded bg-blue-600" />
        </div>
        <p className="mt-2 text-center font-mono text-xs uppercase tracking-widest text-neutral-500">
          Preparing showcase
        </p>
      </div>
    </div>
  );
}
