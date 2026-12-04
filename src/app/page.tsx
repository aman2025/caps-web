import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-stone-500">
        Caps Demo
      </p>
      <Link
        href="/products"
        className="rounded-full border border-stone-700 bg-stone-900 px-6 py-2.5 text-sm text-stone-100 transition-colors hover:border-stone-300 hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-100"
      >
        List →
      </Link>
    </main>
  );
}
