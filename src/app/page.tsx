import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-stone-400">
        Caps Demo
      </p>
      <Link
        href="/products"
        className="rounded-full border border-stone-300 bg-white px-10 py-4 text-base text-stone-900 transition-colors hover:border-stone-900 hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
      >
        列表 →
      </Link>
    </main>
  );
}
