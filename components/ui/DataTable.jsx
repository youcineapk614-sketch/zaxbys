// Simple striped table: first column is the row header. Used by content blocks and home sections.
// Below the sm breakpoint each row stacks into a small card (row header on top, then "Column: value"
// lines), so phones read the whole row without scrolling sideways. Same markup, CSS only.
export default function DataTable({ columns, rows, note }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full text-left text-sm max-sm:block sm:min-w-[28rem]">
          <thead className="bg-brand-navy text-white max-sm:sr-only">
            <tr>
              {columns.map((col) => (
                <th key={col} scope="col" className="px-4 py-3 font-semibold sm:px-5">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 max-sm:block">
            {rows.map((row) => (
              <tr key={row.join("|")} className="even:bg-cream/60 max-sm:block max-sm:px-4 max-sm:py-3">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-medium text-brand-navy max-sm:block max-sm:p-0 max-sm:font-semibold sm:px-5">{cell}</th>
                  ) : (
                    <td
                      key={i}
                      data-label={columns[i]}
                      className="px-4 py-3 text-ink/75 max-sm:mt-1 max-sm:block max-sm:p-0 max-sm:before:mr-1 max-sm:before:font-semibold max-sm:before:text-ink/60 max-sm:before:content-[attr(data-label)_':'] sm:px-5"
                    >
                      {cell}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-3 text-xs text-ink/65">{note}</p>}
    </div>
  );
}
