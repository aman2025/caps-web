"use client";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-stone-500">
        Error
      </p>
      <h1 className="mt-4 font-serif text-2xl text-stone-100">
        Couldn&apos;t load products
      </h1>
      <p className="mt-3 text-sm text-stone-400">
        The product API request failed. Please try again.
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-stone-500">
          digest: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-stone-100 px-4 py-2 text-xs text-stone-950 transition-colors hover:bg-stone-300"
      >
        Try again
      </button>
    </div>
  );
}
