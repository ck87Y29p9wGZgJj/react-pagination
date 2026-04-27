import React from 'react'
import { Outlet } from 'react-router-dom'
import './MainLayout.css'

/**
 * Layout principal de la aplicación
 */
export function MainLayout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1 className="app-title">Mi sitio - Ejemplo de paginado</h1>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
