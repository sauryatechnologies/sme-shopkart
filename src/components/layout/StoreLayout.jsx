
import { Outlet } from 'react-router-dom'

import AnnouncementBar from './AnnouncementBar.jsx'
import StoreHeader from './StoreHeader.jsx'
import CategoryNavigation from './CategoryNavigation.jsx'
import StoreFooter from './StoreFooter.jsx'
import BackToTop from './BackToTop.jsx'

function StoreLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <AnnouncementBar />

      <StoreHeader />
      <CategoryNavigation />

      <main className="flex-1">
        <Outlet />
      </main>

      <StoreFooter />

      <BackToTop />
    </div>
  )
}

export default StoreLayout
