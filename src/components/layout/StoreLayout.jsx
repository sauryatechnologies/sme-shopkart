
import { Outlet } from 'react-router-dom'

import StoreHeader from './StoreHeader.jsx'
import CategoryNavigation from './CategoryNavigation.jsx'
import StoreFooter from './StoreFooter.jsx'

function StoreLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <StoreHeader />
      <CategoryNavigation />

      <main className="flex-1">
        <Outlet />
      </main>

      <StoreFooter />
    </div>
  )
}

export default StoreLayout
