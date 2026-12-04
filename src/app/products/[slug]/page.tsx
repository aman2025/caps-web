import Link from "next/link";

export const metadata = {
  title: "Product Detail",
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href="/products"
        className="text-sm text-stone-400 transition-colors hover:text-stone-100"
      >
        ← Back to products
      </Link>

      <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-stone-500">
        Product Detail
      </p>
      <h1 className="mt-3 font-serif text-2xl text-stone-100 sm:text-3xl">
        Detail page
      </h1>
      <p className="mt-3 text-sm text-stone-400">
        Detail API is not available yet. This page only echoes the URL
        parameter.
      </p>

      <dl className="mt-8 rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <dt className="font-mono text-xs uppercase tracking-[0.3em] text-stone-500">
          slug
        </dt>
        <dd className="mt-2 break-all font-mono text-lg text-stone-100">
          {slug}
        </dd>
      </dl>
    </div>
  );
}
