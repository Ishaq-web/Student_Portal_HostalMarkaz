import { useEffect, useMemo, useState } from 'react'
import { Eye, Printer } from 'lucide-react'
import PaginationFooter from './PaginationFooter'
import StatusBadge from './StatusBadge'

const PAGE_SIZE = 7

export default function SectionList({
  title,
  rows,
  columns,
  search = '',
  searchKeys = [],
  emptyText = 'No records found',
  minWidth = '900px',
  showActions = true,
  onView,
  onPrint,
  pageSize = PAGE_SIZE,
}) {
  const [page, setPage] = useState(1)
  const query = search.trim().toLowerCase()

  const filteredRows = useMemo(() => {
    if (!query || searchKeys.length === 0) return rows
    return rows.filter((row) =>
      searchKeys.some((key) => String(row[key] || '').toLowerCase().includes(query)),
    )
  }, [rows, query, searchKeys])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize))

  useEffect(() => {
    setPage(1)
  }, [query, rows])

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * pageSize
  const visibleRows = filteredRows.slice(startIndex, startIndex + pageSize)
  const gridTemplate = `${columns.map((col) => col.width || '1fr').join(' ')}${
    showActions ? ' 0.85fr' : ''
  }`

  return (
    <div className="mt-[22px] font-syne">
      {title ? (
        <div className="mb-[14px]">
          <h2 className="font-bricolage text-[32px] font-medium text-[#121212]">{title}</h2>
        </div>
      ) : null}

      <section className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
        <div className="overflow-x-auto px-[18px] pt-[18px] pb-[10px]">
          <div
            className="mb-[10px] hidden gap-3 px-[16px] md:grid"
            style={{
              minWidth,
              gridTemplateColumns: gridTemplate,
            }}
          >
            {columns.map((column) => (
              <span key={column.key} className="text-[12px] font-medium text-[#98A2B3]">
                {column.label}
              </span>
            ))}
            {showActions ? (
              <span className="text-right text-[12px] font-medium text-[#98A2B3]">Action</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-[10px]" style={{ minWidth }}>
            {visibleRows.map((row) => (
              <div
                key={row.id}
                className="grid items-center gap-3 rounded-[14px] border border-[#E8EAF0] bg-transparent px-[16px] py-[14px]"
                style={{ gridTemplateColumns: gridTemplate }}
              >
                {columns.map((column) => (
                  <div key={column.key} className="min-w-0">
                    {column.type === 'status' ? (
                      <StatusBadge status={row[column.key]} />
                    ) : (
                      <span
                        className={`block truncate text-[13px] font-medium text-[#121212] ${
                          column.mono ? 'font-sans' : ''
                        }`}
                      >
                        {column.format ? column.format(row[column.key], row) : row[column.key]}
                      </span>
                    )}
                  </div>
                ))}

                {showActions ? (
                  <div className="flex items-center justify-end gap-[8px]">
                    {onView ? (
                      <button
                        type="button"
                        title="View"
                        onClick={() => onView(row)}
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                      >
                        <Eye size={15} strokeWidth={1.8} />
                      </button>
                    ) : null}
                    {onPrint ? (
                      <button
                        type="button"
                        title="Print"
                        onClick={() => onPrint(row)}
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E6EAF0] text-[#98A2B3] transition-colors hover:border-[#00265C] hover:text-[#00265C]"
                      >
                        <Printer size={15} strokeWidth={1.8} />
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}

            {visibleRows.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-[#E8EAF0] px-[16px] py-[28px] text-center text-[13px] text-[#98A2B3]">
                {emptyText}
              </div>
            ) : null}
          </div>
        </div>

        <PaginationFooter
          totalCount={filteredRows.length}
          page={currentPage}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      </section>
    </div>
  )
}
