export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <div className="h-3 w-40 bg-stone-800" />
      <div className="mt-6 h-8 w-24 bg-stone-800" />

      <div className="mt-10 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone-800">
              <th className="py-2 pr-4">
                <div className="h-3 w-6 bg-stone-800" />
              </th>
              <th className="py-2 pr-4">
                <div className="h-3 w-32 bg-stone-800" />
              </th>
              <th className="hidden py-2 pr-4 md:table-cell">
                <div className="h-3 w-28 bg-stone-800" />
              </th>
              <th className="py-2 pr-4">
                <div className="h-3 w-48 bg-stone-800" />
              </th>
              <th className="hidden py-2 sm:table-cell">
                <div className="h-3 w-20 bg-stone-800" />
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }, (_, row) => (
              <tr key={row} className="border-b border-stone-800/60">
                <td className="py-3 pr-4">
                  <div className="h-4 w-6 bg-stone-800" />
                </td>
                <td className="py-3 pr-4">
                  <div className="h-4 w-40 bg-stone-800" />
                </td>
                <td className="hidden py-3 pr-4 md:table-cell">
                  <div className="h-4 w-32 bg-stone-800" />
                </td>
                <td className="py-3 pr-4">
                  <div className="h-4 w-64 bg-stone-800" />
                </td>
                <td className="hidden py-3 sm:table-cell">
                  <div className="h-4 w-20 bg-stone-800" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
