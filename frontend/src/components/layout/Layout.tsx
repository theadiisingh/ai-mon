import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import AmbientBackdrop from './AmbientBackdrop'

export default function Layout() {
  return (
    <div className="app-stage font-sans">
      <AmbientBackdrop />
      <div className="app-shell">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar />
          <main className="flex-1 overflow-auto px-4 pb-8 pt-3 sm:px-6 lg:px-8 lg:pb-10 lg:pt-5">
            <div className="mx-auto w-full max-w-[1320px]">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
