import { Route, Routes } from 'react-router'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/book" element={<CatalogPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
