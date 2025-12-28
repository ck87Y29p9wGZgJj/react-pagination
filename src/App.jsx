import './styles/App.css'
import { Routes, Route, Link } from 'react-router-dom'
import CardList from './components/CardList'
import ItemDetail from './pages/ItemDetail'

function App() {
  return (
    <div>
      <header style={{padding: '12px 16px', borderBottom: '1px solid #eee'}}>
        <Link to="/" style={{textDecoration: 'none', color: '#000'}}>
          <h1 style={{margin: 0, fontSize: '1.2rem'}}>Mi sitio - Ejemplo de paginado</h1>
        </Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<CardList />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
