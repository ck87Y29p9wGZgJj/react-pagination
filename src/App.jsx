import { Routes, Route } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout/MainLayout'
import { CardList } from './shared/components/CardList/CardList'
import { ItemDetail } from './pages/ItemDetail/ItemDetail'
import './styles/App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<CardList />} />
        <Route path="items/:id" element={<ItemDetail />} />
      </Route>
    </Routes>
  )
}

export default App
