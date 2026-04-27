import itemsData from '../../data/items.json'

/**
 * Servicio para gestionar los datos de los items
 */
export const itemsService = {
  /**
   * Obtiene todos los items
   * @returns {Array} Lista completa de items
   */
  getAll() {
    return itemsData
  },

  /**
   * Obtiene un item por su ID
   * @param {string} id - ID del item a buscar
   * @returns {Object|undefined} Item encontrado o undefined
   */
  getById(id) {
    return itemsData.find(item => item.id === id)
  },

  /**
   * Obtiene una página de items con paginación
   * @param {number} page - Número de página (1-based)
   * @param {number} perPage - Cantidad de items por página
   * @returns {Object} Objeto con items, totalPages y currentPage
   */
  getPaginated(page, perPage) {
    const totalItems = itemsData.length
    const totalPages = Math.ceil(totalItems / perPage)
    const start = (page - 1) * perPage
    const items = itemsData.slice(start, start + perPage)

    return {
      items,
      totalPages,
      currentPage: page,
      totalItems
    }
  }
}

export default itemsService
