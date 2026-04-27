import React from 'react'
import './Pagination.css'

/**
 * Componente de paginación reutilizable
 * @param {Object} props - Propiedades del componente
 * @param {number} props.currentPage - Página actual
 * @param {number} props.totalPages - Total de páginas
 * @param {function} props.onPageChange - Callback para cambio de página
 * @param {boolean} props.hasPrev - Si hay página anterior
 * @param {boolean} props.hasNext - Si hay página siguiente
 */
export function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange,
  hasPrev = currentPage > 1,
  hasNext = currentPage < totalPages
}) {
  const pages = []
  for (let i = 1; i <= totalPages; i++) pages.push(i)

  return (
    <nav className="pagination" aria-label="Paginación">
      <button 
        onClick={() => onPageChange(Math.max(1, currentPage - 1))} 
        disabled={!hasPrev}
        aria-label="Página anterior"
      >
        Prev
      </button>

      {pages.map(p => (
        <button
          key={p}
          className={p === currentPage ? 'active' : ''}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? 'page' : undefined}
          aria-label={`Página ${p}`}
        >
          {p}
        </button>
      ))}

      <button 
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} 
        disabled={!hasNext}
        aria-label="Página siguiente"
      >
        Next
      </button>
    </nav>
  )
}

export default Pagination
