import React, { useMemo, memo } from 'react'
import '../styles/Pagination.css'

function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = useMemo(() => {
    const result = []
    for (let i = 1; i <= totalPages; i++) result.push(i)
    return result
  }, [totalPages])

  const handlePrev = () => onPageChange(Math.max(1, currentPage - 1))
  const handleNext = () => onPageChange(Math.min(totalPages, currentPage + 1))

  return (
    <nav className="pagination">
      <button onClick={handlePrev} disabled={currentPage === 1}>
        Prev
      </button>

      {pages.map(p => (
        <button
          key={p}
          className={p === currentPage ? 'active' : ''}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button onClick={handleNext} disabled={currentPage === totalPages}>
        Next
      </button>
    </nav>
  )
}

export default memo(Pagination)
