import { Route, Routes } from 'react-router'
import BookPage from './pages/BookPage'
import CatalogPage from './pages/CatalogPage'
import HomePage from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/book" element={<CatalogPage />} />
      <Route path="/book/:id" element={<BookPage />} />
    </Routes>
  )
}
