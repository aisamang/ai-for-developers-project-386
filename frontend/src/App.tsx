import { Route, Routes } from 'react-router'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/book" element={<CatalogPage />} />
    </Routes>
  )
}
