
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import App from '../App.jsx'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />

        {/* Temporary fallback until additional pages are implemented */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
