import { useState, useMemo } from 'react'
import { itemsService } from '../services/itemsService'

/**
 * Hook personalizado para gestionar la lógica de items con paginación
 * @param {number} perPage - Cantidad de items por página (default: 6)
 * @returns {Object} Estado y métodos para manejar items
 */
export function useItems(perPage = 6) {
  const [page, setPage] = useState(1)

  // Obtener datos paginados del servicio
  const { items, totalPages, currentPage, totalItems } = useMemo(
    () => itemsService.getPaginated(page, perPage),
    [page, perPage]
  )

  // Navegación de páginas
  const nextPage = () => setPage(prev => Math.min(totalPages, prev + 1))
  const prevPage = () => setPage(prev => Math.max(1, prev - 1))
  const goToPage = (pageNum) => setPage(pageNum)

  return {
    items,
    pagination: {
      currentPage,
      totalPages,
      totalItems,
      perPage,
      hasNext: currentPage < totalPages,
      hasPrev: currentPage > 1
    },
    actions: {
      nextPage,
      prevPage,
      goToPage,
      setPage
    }
  }
}

export default useItems
