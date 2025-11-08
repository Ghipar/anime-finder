import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SearchPage from './features/search/SearchPage'
import DetailPage from './detail/DetailPage'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/anime/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}
