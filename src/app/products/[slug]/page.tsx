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
        className="text-sm text-stone-500 transition-colors hover:text-stone-900"
      >
        ← Back to products
      </Link>

      <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-stone-400">
        Product Detail
      </p>
      <h1 className="mt-3 font-serif text-4xl text-stone-900">Detail page</h1>
      <p className="mt-3 text-sm text-stone-600">
        Detail API is not available yet. This page only echoes the URL
        parameter.
      </p>

      <dl className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
        <dt className="font-mono text-xs uppercase tracking-[0.3em] text-stone-400">
          slug
        </dt>
        <dd className="mt-2 break-all font-mono text-lg text-stone-900">
          {slug}
        </dd>
      </dl>
    </div>
  );
}
